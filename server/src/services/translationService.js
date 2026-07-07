export const supportedLanguages = ["English", "Hindi", "Spanish", "French", "Arabic"];

const languageMeta = {
  English: { label: "English", prefix: "" },
  Hindi: { label: "Hindi", prefix: "हिंदी mock translation: " },
  Spanish: { label: "Spanish", prefix: "Español simulado: " },
  French: { label: "French", prefix: "Français simulé: " },
  Arabic: { label: "Arabic", prefix: "ترجمة عربية تجريبية: " }
};

export function translateText(text, language = "English") {
  if (language === "English") {
    return text;
  }

  const meta = languageMeta[language] ?? languageMeta.English;
  return `${meta.prefix}${text}`;
}

export function getLanguageDirection(language = "English") {
  return language === "Arabic" ? "rtl" : "ltr";
}
