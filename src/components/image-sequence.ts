// An image sequence (a Blender turntable, an assembly, a product opening) drawn on one canvas and
// scrubbed by scroll or drag. Copy into src/components/ when a site needs it; it is not in the starter
// because most sites do not.
//
// From the perfume test (2026-11-29): the first version drew <img> elements in the scroll handler and
// dropped 2-7 of ~225 frames with the CPU slowed 4x; a no-op drawImage gave zero drops, so the cost was
// the image being decoded again on the main thread. Frames are now ImageBitmaps, decoded once, off the
// main thread, before they are ever drawn: zero drops at 1280 and 380.
//
//   const frames = loadFrames({ count: 48, url: (i) => `/3d/turntable/f${String(i).padStart(3, '0')}.webp`,
//                               stride: frameStride(), priority: [0, 16, 32], onFirst: () => paint(0) });
//   const paint = (f: number) => drawFrame(canvas, frames.at(f));   // call from a rAF-throttled scroll handler
//
// Keep the rest: the canvas is sized to the frame once, a frame already on the canvas is not redrawn,
// the rest poses load first, the others four at a time, and a weak device keeps every second frame.

/** True when the browser draws without a GPU (techniques.md §4): use a lighter path there. */
export function softwareRenderer(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|softpipe|basic render|software/i.test(name);
  } catch {
    return true;
  }
}

/** A weak device keeps every second frame: half the memory and decoding, the same turn. */
export function frameStride(): number {
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return mem <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2 || softwareRenderer() ? 2 : 1;
}

export type Frame = { key: number; w: number; h: number; src: CanvasImageSource };
export type Frames = { at(i: number): Frame | undefined; stop(): void };

export function loadFrames(o: {
  count: number;
  url: (i: number) => string;
  stride?: number;
  priority?: number[];
  onFirst?: () => void;
  /** false for a sequence with a start and an end (a camera move): never borrow across the ends */
  loop?: boolean;
}): Frames {
  const { count, url, stride = 1, priority = [0], onFirst, loop = true } = o;
  const loaded = new Map<number, Frame>();
  const wanted: number[] = [];
  const seen = new Set<number>();
  const want = (i: number) => {
    const k = (((Math.round(i / stride) * stride) % count) + count) % count;
    if (!seen.has(k)) {
      seen.add(k);
      wanted.push(k);
    }
  };
  priority.forEach(want);
  for (let i = 0; i < count; i += stride) want(i);
  let next = 0;
  let first = true;
  let stopped = false;
  const pump = () => {
    if (stopped || next >= wanted.length) return;
    const i = wanted[next++];
    const done = (src: CanvasImageSource, w: number, h: number) => {
      loaded.set(i, { key: i, w, h, src });
      if (first) {
        first = false;
        onFirst?.();
      }
      pump();
    };
    // fetch + createImageBitmap(blob) decodes off the main thread; an <img> is the fallback
    if (typeof createImageBitmap === 'function' && typeof fetch === 'function') {
      fetch(url(i))
        .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
        .then((blob) => createImageBitmap(blob))
        .then((bmp) => done(bmp, bmp.width, bmp.height), () => pump());
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => done(img, img.naturalWidth, img.naturalHeight);
    img.onerror = pump;
    img.src = url(i);
  };
  for (let n = 0; n < 3; n++) pump(); // three at a time: fills in fast without starving the page
  return {
    /** the loaded frame nearest to i: while loading, a neighbour stands in */
    at(i) {
      if (!loop) {
        const f = Math.min(count - 1, Math.max(0, Math.round(i)));
        for (let d = 0; d < count; d++) {
          const a = loaded.get(f - d);
          if (a) return a;
          const b = loaded.get(f + d);
          if (b) return b;
        }
        return undefined;
      }
      const f = ((Math.round(i) % count) + count) % count;
      for (let d = 0; d < count / 2; d++) {
        const a = loaded.get((f + d) % count);
        if (a) return a;
        const b = loaded.get((f - d + count) % count);
        if (b) return b;
      }
      return undefined;
    },
    stop() {
      stopped = true;
    },
  };
}

const lastKey = new WeakMap<HTMLCanvasElement, number>();

/** Draws a frame unless it is already on the canvas; sizes the canvas to the frame once. */
export function drawFrame(canvas: HTMLCanvasElement, fr: Frame | undefined) {
  if (!fr) return;
  if (canvas.width !== fr.w || canvas.height !== fr.h) {
    canvas.width = fr.w; // resizing clears the canvas, so the frame is drawn again below
    canvas.height = fr.h;
    lastKey.delete(canvas);
  }
  if (lastKey.get(canvas) === fr.key) return;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(fr.src, 0, 0);
  lastKey.set(canvas, fr.key);
}
