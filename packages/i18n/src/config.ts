import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import faCommon from './locales/fa/common.json';
import enCommon from './locales/en/common.json';

/**
 * Translation resources organized by locale
 */
const resources = {
  fa: {
    common: faCommon,
  },
  en: {
    common: enCommon,
  },
};

/**
 * i18next configuration
 * Initialized with Persian (fa) as default language and English (en) as fallback
 */
i18n.use(initReactI18next).init({
  resources,
  lng: 'fa', // Default language: Persian
  fallbackLng: 'en', // Fallback language: English
  defaultNS: 'common',
  interpolation: {
    escapeValue: false, // React already escapes values
  },
});

export default i18n;
