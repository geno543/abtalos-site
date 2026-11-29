// One message file per locale; nothing else spells copy (alt, aria-label and titles included). The
// default locale's file is the schema: a missing key in another file is a type error, and
// tools/check-messages.mjs fails on key drift, empty strings and orders in the copy.
import en from '../../messages/en.json';
import ar from '../../messages/ar.json';
import type { Locale } from './locales';

export type Messages = typeof en;

const byLocale: Record<Locale, Messages> = { 'en': en, 'ar': ar as Messages };

export function getMessages(locale: Locale): Messages {
  return byLocale[locale];
}

/** The copy of one inner page (`pages.<slug>` in the messages file). */
export type PageCopy = { nav: string; meta: { title: string; description: string }; title: string; lead: string };

export function pageCopy(locale: Locale, slug: string): PageCopy | undefined {
  return (getMessages(locale).pages as unknown as Record<string, PageCopy>)[slug];
}

/** The copy of one detail page (`details.<section>.<slug>`): a practice area, a project, a branch. */
export type DetailCopy = { meta: { title: string; description: string }; title: string; lead: string };

export function detailCopy(locale: Locale, section: string, slug: string): DetailCopy | undefined {
  return (getMessages(locale).details as unknown as Record<string, Record<string, DetailCopy>>)[section]?.[slug];
}

/** `{name}` substitution; format numbers before passing them in. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => (key in values ? String(values[key]) : `{${key}}`));
}
