// Every page: the shared bar, the page's sections in <main id="content">, the closing composer and the
// strip, and the page behaviour. `path` is the page's path without the locale prefix ('/', '/about').
import type { ReactNode } from 'react';
import { Behaviour } from '@/components/behaviour';
import { CtaWatch } from '@/components/cta-watch';
import { Smooth } from '@/components/smooth';
import type { Locale } from '@/i18n/locales';
import { Footer } from '@/site/footer';
import { Header } from '@/site/header';

export function Shell({ locale, path, children, close = true }: { locale: Locale; path: string; children: ReactNode; close?: boolean }) {
  return (
    <>
      <Header locale={locale} path={path} />
      <main id="content">{children}</main>
      <Footer locale={locale} path={path} close={close} />
      <Behaviour />
      <CtaWatch />
      <Smooth />
    </>
  );
}
