import { AlertTriangle, Send, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { QUICK_PROMPTS, ROLE_SUMMARIES } from "../constants/appConstants.js";
import { useDebounce } from "../hooks/useDebounce.js";
import { api } from "../services/api.js";

function createId(prefix) {
  return `${prefix}-${globalThis.crypto?.randomUUID?.() ?? Date.now()}`;
}

function initialMessages(role) {
  return [
    {
      id: "welcome",
      author: "assistant",
      type: "general",
      text: `You are chatting as ${role}. ${ROLE_SUMMARIES[role]}`
    }
  ];
}

export function ChatAssistant({ role, language, zones, accessibilityMode }) {
  const [messages, setMessages] = useState(() => initialMessages(role));
  const [input, setInput] = useState("");
  const [userLocation, setUserLocation] = useState("Gate A");
  const [isSending, setIsSending] = useState(false);
  const debouncedInput = useDebounce(input, 200);

  const visiblePrompts = useMemo(
    () => QUICK_PROMPTS.filter((prompt) => prompt.role === role || (role !== "Fan" && prompt.role === "Fan")).slice(0, 4),
    [role]
  );

  useEffect(() => {
    setMessages(initialMessages(role));
  }, [role]);

  async function sendMessage(text = input) {
    const clean = text.trim();
    if (!clean || isSending) return;

    const userMessage = {
      id: createId("user"),
      author: "user",
      text: clean
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsSending(true);

    try {
      const response = await api.chat({
        role,
        language,
        message: clean,
        userLocation,
        accessibilityMode,
        lowCrowdPreference: accessibilityMode
      });

      setMessages((current) => [
        ...current,
        {
          id: createId("assistant"),
          author: "assistant",
          type: response.type,
          text: response.text,
          emergency: response.emergency,
          routes: response.routes,
          grounding: response.grounding,
          mode: response.mode
        }
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: createId("error"),
          author: "assistant",
          type: "error",
          text: error.message || "The assistant is unavailable. Please try again."
        }
      ]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <aside className="assistant-panel" aria-labelledby="assistant-title">
      <div className="assistant-header">
        <div>
          <p className="eyebrow">GenAI assistant</p>
          <h2 id="assistant-title">Ask StadiumPulse</h2>
        </div>
        <Sparkles aria-hidden="true" />
      </div>

      <div className="role-context" role="note">
        <strong>{role}</strong>
        <span>{ROLE_SUMMARIES[role]}</span>
      </div>

      <label className="field">
        <span>Your current location</span>
        <select value={userLocation} onChange={(event) => setUserLocation(event.target.value)}>
          {(zones.length ? zones : [{ id: "gate-a", name: "Gate A" }]).map((zone) => (
            <option key={zone.id} value={zone.name}>
              {zone.name}
            </option>
          ))}
        </select>
      </label>

      <div className="quick-prompts" aria-label="Example prompts">
        {visiblePrompts.map((prompt) => {
          const Icon = prompt.icon;
          return (
            <button key={prompt.text} type="button" onClick={() => sendMessage(prompt.text)}>
              <Icon aria-hidden="true" size={16} />
              <span>{prompt.text}</span>
            </button>
          );
        })}
      </div>

      <div className="chat-log" role="log" aria-live="polite" aria-label="Assistant conversation">
        {messages.map((message) => (
          <article key={message.id} className={`chat-message ${message.author} ${message.type ?? ""}`}>
            {message.type === "emergency" && <AlertTriangle aria-hidden="true" size={18} />}
            <p>{message.text}</p>
            {message.routes?.length > 0 && (
              <ul className="mini-route-list" aria-label="Suggested route cards">
                {message.routes.slice(0, 2).map((route) => (
                  <li key={route.id}>
                    <strong>{route.estimatedTimeMinutes} min</strong> {route.path.join(" > ")}
                  </li>
                ))}
              </ul>
            )}
            {message.grounding && (
              <div className="grounding-list" aria-label="Mock data used">
                <span>{message.mode ?? "MOCK_AI"}</span>
                {message.grounding.sources.map((source) => (
                  <span key={source}>{source}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <form
        className="chat-form"
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage();
        }}
      >
        <label className="sr-only" htmlFor="assistant-message">
          Ask the StadiumPulse assistant
        </label>
        <textarea
          id="assistant-message"
          value={input}
          rows={3}
          maxLength={1000}
          placeholder={`Ask as ${role}`}
          onChange={(event) => setInput(event.target.value)}
        />
        <div className="chat-form-footer">
          <span aria-live="polite">{debouncedInput.length}/1000</span>
          <button type="submit" disabled={!input.trim() || isSending}>
            <Send aria-hidden="true" size={18} />
            <span>{isSending ? "Sending" : "Send"}</span>
          </button>
        </div>
      </form>
    </aside>
  );
}
