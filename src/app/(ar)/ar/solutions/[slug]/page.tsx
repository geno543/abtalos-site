import { detailCopy } from '@/i18n/messages';
import { details } from '@/site/data';
import { metadataFor } from '@/site/document';
import { SolutionDetail } from '@/site/pages/solution-detail';

type Props = { params: Promise<{ slug: string }> };

// Only the slugs in data.ts exist; anything else is the 404 (a static export has no server to ask).
export const dynamicParams = false;

export function generateStaticParams() {
  return (details['solutions'] ?? []).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return metadataFor('ar', `/solutions/${slug}`, undefined, detailCopy('ar', 'solutions', slug)?.meta);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <SolutionDetail locale="ar" slug={slug} />;
}
