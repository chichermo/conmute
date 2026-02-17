import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import es from "../locales/es.json";
import en from "../locales/en.json";
import nl from "../locales/nl.json";
import fr from "../locales/fr.json";
import de from "../locales/de.json";
import ar from "../locales/ar.json";
import ru from "../locales/ru.json";
import uk from "../locales/uk.json";
import zh from "../locales/zh.json";
import ja from "../locales/ja.json";

export const SUPPORTED_LANGUAGES = [
  { code: "es", name: "Español" },
  { code: "en", name: "English" },
  { code: "nl", name: "Nederlands" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "ar", name: "العربية", rtl: true },
  { code: "ru", name: "Русский" },
  { code: "uk", name: "Українська" },
  { code: "zh", name: "简体中文" },
  { code: "ja", name: "日本語" },
] as const;

const resources = {
  es: { translation: es },
  en: { translation: en },
  nl: { translation: nl },
  fr: { translation: fr },
  de: { translation: de },
  ar: { translation: ar },
  ru: { translation: ru },
  uk: { translation: uk },
  zh: { translation: zh },
  ja: { translation: ja },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: Object.keys(resources),
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
