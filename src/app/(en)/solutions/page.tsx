import { metadataFor } from '@/site/document';
import { Solutions } from '@/site/pages/solutions';

export const metadata = metadataFor('en', '/solutions', 'solutions');

export default function Page() {
  return <Solutions locale="en" />;
}
