import { metadataFor } from '@/site/document';
import { Lab } from '@/site/pages/lab';

export const metadata = metadataFor('en', '/lab', 'lab');

export default function Page() {
  return <Lab locale="en" />;
}
