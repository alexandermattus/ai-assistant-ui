'use client';

import { Button, Card, CardHeader, CardTitle, CardContent, Input } from '@ai-assistant/ui';
import { useUIStore } from '@ai-assistant/shared';
import { useTranslation } from '@ai-assistant/i18n';

export default function Home() {
  const { t } = useTranslation();
  const { theme, locale, setTheme, setLocale } = useUIStore();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center">
          {t('appName')}
        </h1>

        <Card>
          <CardHeader>
            <CardTitle>{t('navigation.settings')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Theme</label>
              <div className="flex gap-2">
                <Button
                  variant={theme === 'mono' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTheme('mono')}
                >
                  Mono
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTheme('dark')}
                >
                  Dark
                </Button>
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTheme('light')}
                >
                  Light
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Language</label>
              <div className="flex gap-2">
                <Button
                  variant={locale === 'fa' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLocale('fa')}
                >
                  فارسی
                </Button>
                <Button
                  variant={locale === 'en' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLocale('en')}
                >
                  English
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">{t('actions.send')}</label>
              <Input placeholder={t('appName')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('navigation.chat')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-[var(--fg-secondary)]">
              Welcome to the AI Assistant! This is a demo of the monorepo setup.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
