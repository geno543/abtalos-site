// A frame sequence on a canvas (the hall's film, the closing's draft). Frames load in order, the first
// dozen one by one so the picture appears early, the rest four at a time, each decoded before it counts; the nearest loaded frame is
// drawn, and only when it changes. On wide screens the picture covers the canvas (optionally a little
// larger and pushed away from the text); on tall screens it sits in the upper part, above the copy.

export type FrameOptions = {
  /** wide screens: scale beyond cover */
  zoom?: number;
  /** wide screens: horizontal push away from the text, as a fraction of the width */
  shift?: number;
  /** wide screens: vertical anchor, 0 top .. 1 bottom */
  y?: number;
  /** tall screens: the part of the height the picture takes */
  tall?: number;
  tallZoom?: number;
  /** tall screens: vertical anchor inside that part */
  ty?: number;
};

export function frames(canvas: HTMLCanvasElement, dir: string, n: number, o: FrameOptions = {}) {
  const ctx = canvas.getContext('2d')!;
  const loaded: (HTMLImageElement | undefined)[] = [];
  let shown = -1;
  let dead = false;
  const size = () => {
    const d = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * d);
    canvas.height = Math.round(canvas.clientHeight * d);
    shown = -1;
  };
  window.addEventListener('resize', size);
  size();
  const load = (i: number) =>
    new Promise<void>((ok) => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => {
        // decoded off the main thread before it counts as loaded, so drawing it never decodes
        const done = () => {
          loaded[i] = im;
          ok();
        };
        if (im.decode) im.decode().then(done, done);
        else done();
      };
      im.onerror = () => ok();
      im.src = `${dir}/f${String(i).padStart(3, '0')}.webp`;
    });
  const ready = (async () => {
    for (let i = 0; i < Math.min(n, 12) && !dead; i++) await load(i);
    void (async () => {
      for (let i = 12; i < n && !dead; i += 4) await Promise.all([0, 1, 2, 3].map((k) => (i + k < n ? load(i + k) : undefined)));
    })();
    return Boolean(loaded[0]);
  })();
  const draw = (pos: number) => {
    let k = Math.max(0, Math.min(n - 1, Math.round(pos * (n - 1))));
    while (k > 0 && !loaded[k]) k--;
    const f = loaded[k];
    if (!f || k === shown) return;
    shown = k;
    const W = canvas.width;
    const H = canvas.height;
    const tall = H > W;
    const boxH = tall ? H * (o.tall ?? 0.62) : H;
    const s = Math.max(W / f.width, boxH / f.height) * (tall ? (o.tallZoom ?? 1) : (o.zoom ?? 1));
    const w = f.width * s;
    const h = f.height * s;
    const dx = tall ? 0 : (o.shift ?? 0) * W * (document.documentElement.dir === 'rtl' ? -1 : 1);
    ctx.fillStyle = '#060607';
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(f, (W - w) / 2 + dx, tall ? (boxH - h) * (o.ty ?? 0) : (H - h) * (o.y ?? 0.5), w, h);
  };
  const stop = () => {
    dead = true;
    window.removeEventListener('resize', size);
  };
  return { ready, draw, stop };
}

/** The set of frames that fits the screen: `-s` for phones, `-l` for large screens, the plain one between. */
export const seqDir = (base: string) => (window.matchMedia('(max-width: 760px)').matches ? `${base}-s` : window.matchMedia('(min-width: 1500px)').matches ? `${base}-l` : base);
