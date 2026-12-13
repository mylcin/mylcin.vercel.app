import { Archivo, Kode_Mono } from 'next/font/google';

/**
 * Archivo for reading. Weight axis only: the width axis would add to every
 * page for nothing the site uses. latin-ext is preloaded too — the name alone
 * (ı, ç) needs it on every page.
 */
const sans = Archivo({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-archivo',
});

/** Kode Mono, cut sharp, for titles, chrome, metadata, code and the console. */
const mono = Kode_Mono({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-kode-mono',
});

export const fontVariables = `${sans.variable} ${mono.variable}`;
