import { pathFor } from '@/i18n/locales';
import { getMessages } from '@/i18n/messages';
import { PageHead } from '@/site/blocks';
import { Shell } from '@/site/shell';

export default function NotFound() {
  const m = getMessages('en');
  return (
    <Shell locale="en" path="/">
      <PageHead title={m.notFound.title} lead={m.notFound.lead} />
      <p className="wrap" style={{ paddingBottom: 96 }}>
        <a href={pathFor('en', '/')} className="link">
          {m.notFound.back} <span className="arrow">→</span>
        </a>
      </p>
    </Shell>
  );
}
