'use client';

import './globals.css';
import { AppShell } from '@ai-assistant/ui';
import { useUIStore } from '@ai-assistant/shared';
import { useEffect } from 'react';
import { i18n } from '@ai-assistant/i18n';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, locale } = useUIStore();

  useEffect(() => {
    // Initialize theme and locale on mount
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('dir', locale === 'fa' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', locale);
    i18n.changeLanguage(locale);
  }, [theme, locale]);

  return (
    <html lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'} data-theme={theme}>
      <body>
        <AppShell>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
