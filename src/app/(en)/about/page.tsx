import { metadataFor } from '@/site/document';
import { About } from '@/site/pages/about';

export const metadata = metadataFor('en', '/about', 'about');

export default function Page() {
  return <About locale="en" />;
}
