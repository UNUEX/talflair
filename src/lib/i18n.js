import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import Backend from 'i18next-http-backend' 

i18n
  .use(Backend)  // ← добавьте
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: undefined, // пусть detector сам определяет
    fallbackLng: 'ru',
    supportedLngs: ['ru', 'en', 'kz'],
    defaultNS: 'common',
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json'  // Файлы берутся из public
    },
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'cookie', 'navigator'],
      caches: ['localStorage']
    }
  })

export default i18n