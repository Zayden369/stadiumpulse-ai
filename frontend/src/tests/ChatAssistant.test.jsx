import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ChatAssistant } from "../components/ChatAssistant.jsx";
import { api } from "../services/api.js";

vi.mock("../services/api.js", () => ({
  api: {
    chat: vi.fn()
  }
}));

const zones = [
  { id: "gate-a", name: "Gate A" },
  { id: "gate-b", name: "Gate B" }
];

describe("ChatAssistant", () => {
  beforeEach(() => {
    api.chat.mockReset();
  });

  it("sends selected role context and renders grounding metadata", async () => {
    api.chat.mockResolvedValueOnce({
      type: "operations",
      text: "Organizer decision support: Gate B needs lane balancing.",
      grounding: { sources: ["crowdMetrics", "staffTasks"], notes: [] },
      mode: "MOCK_AI"
    });

    render(<ChatAssistant role="Organizer" language="English" zones={zones} accessibilityMode />);

    fireEvent.change(screen.getByLabelText(/your current location/i), { target: { value: "Gate B" } });
    fireEvent.click(screen.getByRole("button", { name: /suggest staff allocation/i }));

    await waitFor(() => {
      expect(api.chat).toHaveBeenCalledWith(
        expect.objectContaining({
          role: "Organizer",
          language: "English",
          message: "Suggest staff allocation for the next 30 minutes.",
          userLocation: "Gate B",
          accessibilityMode: true,
          lowCrowdPreference: true
        })
      );
    });

    expect(await screen.findByText(/Organizer decision support/i)).toBeInTheDocument();
    expect(screen.getByText("MOCK_AI")).toBeInTheDocument();
    expect(screen.getByText("crowdMetrics")).toBeInTheDocument();
  });
});
