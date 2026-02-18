import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import itTranslation from './locales/it';
import enTranslation from './locales/en';
import uaTranslation from './locales/ua';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      it: { translation: itTranslation },
      en: { translation: enTranslation },
      ua: { translation: uaTranslation }
    },
    lng: "it", // Default language
    fallbackLng: "it",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;