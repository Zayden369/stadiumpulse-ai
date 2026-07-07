import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    name: "frontend",
    environment: "jsdom",
    globals: true,
    setupFiles: "frontend/src/tests/setup.js",
    include: ["frontend/src/**/*.test.jsx"]
  }
});
