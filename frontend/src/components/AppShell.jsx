import { Activity } from "lucide-react";
import { NAV_ITEMS } from "../constants/appConstants.js";
import { AccessibilityToolbar } from "./AccessibilityToolbar.jsx";
import { LanguageSelector } from "./LanguageSelector.jsx";

export function AppShell({
  children,
  currentPage,
  onPageChange,
  language,
  onLanguageChange,
  accessibilityMode,
  highContrast,
  largeText,
  onAccessibilityMode,
  onHighContrast,
  onLargeText
}) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="topbar">
        <button className="brand" type="button" onClick={() => onPageChange("home")} aria-label="Go to home">
          <Activity aria-hidden="true" />
          <span>StadiumPulse AI</span>
        </button>
        <div className="topbar-actions">
          <LanguageSelector language={language} onLanguageChange={onLanguageChange} />
        </div>
      </header>

      <AccessibilityToolbar
        accessibilityMode={accessibilityMode}
        highContrast={highContrast}
        largeText={largeText}
        onAccessibilityMode={onAccessibilityMode}
        onHighContrast={onHighContrast}
        onLargeText={onLargeText}
      />

      <nav className="main-nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={currentPage === item.id ? "is-active" : ""}
              onClick={() => onPageChange(item.id)}
              aria-label={item.label}
              aria-current={currentPage === item.id ? "page" : undefined}
            >
              <Icon aria-hidden="true" size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <main id="main-content" className="main-content">
        {children}
      </main>
    </div>
  );
}
