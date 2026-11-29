import { metadataFor } from '@/site/document';
import { Courses } from '@/site/pages/courses';

export const metadata = metadataFor('en', '/courses', 'courses');

export default function Page() {
  return <Courses locale="en" />;
}
