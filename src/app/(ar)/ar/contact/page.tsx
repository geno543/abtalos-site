import { metadataFor } from '@/site/document';
import { Contact } from '@/site/pages/contact';

export const metadata = metadataFor('ar', '/contact', 'contact');

export default function Page() {
  return <Contact locale="ar" />;
}
