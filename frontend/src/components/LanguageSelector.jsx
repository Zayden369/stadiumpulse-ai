import { LANGUAGES } from "../constants/appConstants.js";

export function LanguageSelector({ language, onLanguageChange }) {
  return (
    <label className="field compact-field">
      <span>Language</span>
      <select value={language} onChange={(event) => onLanguageChange(event.target.value)} aria-label="Assistant language">
        {LANGUAGES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}
