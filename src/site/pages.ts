// The site's pages besides home, in navigation order. Each has its copy under `pages.<slug>` in every
// messages file, a route per locale, and a body in src/site/pages/<slug>.tsx.
export const pages = ['solutions', 'courses', 'lab', 'about', 'contact'] as const;
export type PageSlug = (typeof pages)[number];
