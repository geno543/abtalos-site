import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// The web app manifest: the logo's Android icons (public/, from brand/logo/final/png/) on brand black.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AB Talos',
    short_name: 'AB Talos',
    description: 'Myths, made real. AB Talos designs and builds intelligent things.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0b',
    theme_color: '#0a0a0b',
    icons: [
      { src: '/android-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
