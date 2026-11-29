import { metadataFor } from '@/site/document';
import { Courses } from '@/site/pages/courses';

export const metadata = metadataFor('ar', '/courses', 'courses');

export default function Page() {
  return <Courses locale="ar" />;
}
