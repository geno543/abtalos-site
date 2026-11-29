import { metadataFor } from '@/site/document';
import { Lab } from '@/site/pages/lab';

export const metadata = metadataFor('ar', '/lab', 'lab');

export default function Page() {
  return <Lab locale="ar" />;
}
