// Pictures from public/photos/<name>-<width>.webp (made by tools/prepare-photos.mjs). The widths of
// each picture are listed in photos.json, written by the same script, so srcset never points at a
// file that does not exist.
import photos from './photos.json';

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

export function Img({ name, alt, sizes = '100vw', className, priority }: Props) {
  const entry = (photos as Record<string, { widths: number[]; w: number; h: number }>)[name];
  if (!entry) throw new Error(`photo "${name}" is not in photos.json`);
  const { widths, w, h } = entry;
  const largest = widths[widths.length - 1];
  return (
    <img
      src={`/photos/${name}-${largest}.webp`}
      srcSet={widths.map((x) => `/photos/${name}-${x}.webp ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
