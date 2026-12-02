import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import es from "./locales/es.json";
import en from "./locales/en.json";

// Mantiene <html lang="..."> sincronizado con el idioma activo (accesibilidad y SEO)
i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = i18n.resolvedLanguage ?? lng;
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: es },
      en: { translation: en },
    },
    supportedLngs: ["es", "en"],
    nonExplicitSupportedLngs: true, // "es-AR", "en-US", etc. usan "es" / "en"
    fallbackLng: "es",
    detection: {
      // Primero la elección guardada; si no hay, el idioma del navegador
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  });

export default i18n;
