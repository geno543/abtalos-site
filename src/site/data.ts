// The solutions, one detail page each. Adding one is adding its slug here and its copy under
// solutions.<slug> and details.solutions.<slug> in every messages file (its picture is solutions.<slug>.img).
export const solutionSlugs = ['ai-agents', 'automations', 'computer-vision', 'iot', 'robotics', 'apps-web', 'geo-seo'] as const;
export type SolutionSlug = (typeof solutionSlugs)[number];
export const details: Record<string, readonly string[]> = { solutions: solutionSlugs };
