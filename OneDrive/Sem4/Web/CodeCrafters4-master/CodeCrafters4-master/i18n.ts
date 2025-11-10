// i18n.js or i18n.ts

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import englishJson from "./public/locales/en/englishLan.json";
import germanJson from './public/locales/de/germanLan.json';

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: {
      en: { translation: englishJson},
      de: { translation: germanJson },
    },
    lng: 'en', // default language
    fallbackLng: 'en', // fallback language
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
