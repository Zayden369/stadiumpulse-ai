import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppShell } from "../components/AppShell.jsx";

const noop = vi.fn();

describe("AppShell", () => {
  it("renders accessible navigation labels and skip link", () => {
    render(
      <AppShell
        currentPage="home"
        onPageChange={noop}
        language="English"
        onLanguageChange={noop}
        accessibilityMode={false}
        highContrast={false}
        largeText={false}
        onAccessibilityMode={noop}
        onHighContrast={noop}
        onLargeText={noop}
      >
        <p>Content</p>
      </AppShell>
    );

    expect(screen.getByRole("link", { name: /skip to main content/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /navigation/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /emergency/i })).toBeInTheDocument();
  });
});
