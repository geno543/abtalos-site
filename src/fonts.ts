// Geist for all Latin text (the brand's type), Geist Mono for labels and inside product screens.
// Geist has no Arabic, so Arabic uses IBM Plex Sans Arabic: engineered and plain, close to Geist's
// proportions, for headlines and text. globals.css maps these per <html lang>.
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from 'next/font/google';

const latin = Geist({ variable: '--font-latin', subsets: ['latin'], display: 'swap' });
const mono = Geist_Mono({ variable: '--font-mono-latin', subsets: ['latin'], weight: ['400', '500'], display: 'swap' });
const arabic = IBM_Plex_Sans_Arabic({ variable: '--font-arabic', subsets: ['arabic'], weight: ['300', '400', '500', '600'], display: 'swap' });

/** Every variable, on <html>, so both scripts are always available (Latin names inside Arabic). */
export const fontVariables = [latin.variable, mono.variable, arabic.variable].join(' ');
