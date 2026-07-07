export function AccessibilityToolbar({
  accessibilityMode,
  highContrast,
  largeText,
  onAccessibilityMode,
  onHighContrast,
  onLargeText
}) {
  return (
    <section className="access-toolbar" aria-label="Accessibility display controls">
      <label>
        <input type="checkbox" checked={accessibilityMode} onChange={(event) => onAccessibilityMode(event.target.checked)} />
        Accessibility mode
      </label>
      <label>
        <input type="checkbox" checked={highContrast} onChange={(event) => onHighContrast(event.target.checked)} />
        High contrast
      </label>
      <label>
        <input type="checkbox" checked={largeText} onChange={(event) => onLargeText(event.target.checked)} />
        Large text
      </label>
    </section>
  );
}
