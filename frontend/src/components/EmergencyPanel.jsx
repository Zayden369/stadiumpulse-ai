import { AlertTriangle, BellRing } from "lucide-react";
import { useState } from "react";
import { api } from "../services/api.js";

export function EmergencyPanel({ role }) {
  const [message, setMessage] = useState("Medical assistance needed near Food Court");
  const [location, setLocation] = useState("Food Court");
  const [alert, setAlert] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  async function sendAlert() {
    if (!message.trim()) return;
    setIsSending(true);
    setError("");
    try {
      const result = await api.emergencyAlert({
        role,
        message,
        userLocation: location
      });
      setAlert(result);
    } catch (err) {
      setError(err.message || "Unable to simulate alert.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="panel emergency-panel" aria-labelledby="emergency-title">
      <div className="section-heading">
        <p className="eyebrow">Safety handling</p>
        <h2 id="emergency-title">Emergency assistance demo</h2>
      </div>
      <div className="emergency-warning" role="note">
        <AlertTriangle aria-hidden="true" />
        <p>This is a demo and is not connected to real emergency systems. In a real emergency, contact local emergency services or venue staff immediately.</p>
      </div>
      <form
        className="route-form"
        onSubmit={(event) => {
          event.preventDefault();
          sendAlert();
        }}
      >
        <label className="field">
          <span>Location</span>
          <input value={location} onChange={(event) => setLocation(event.target.value)} />
        </label>
        <label className="field">
          <span>Situation</span>
          <input value={message} onChange={(event) => setMessage(event.target.value)} />
        </label>
        <button type="submit" disabled={isSending || !message.trim()}>
          <BellRing aria-hidden="true" size={18} />
          {isSending ? "Sending demo alert" : "Simulate staff alert"}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}

      {alert && (
        <article className="structured-guidance" aria-live="polite">
          <h3>Structured guidance</h3>
          <dl>
            <div>
              <dt>Nearest help point</dt>
              <dd>{alert.guidance.nearestHelpPoint}</dd>
            </div>
            <div>
              <dt>Emergency contact</dt>
              <dd>{alert.guidance.emergencyContact}</dd>
            </div>
            <div>
              <dt>Immediate action</dt>
              <dd>{alert.guidance.recommendedImmediateAction}</dd>
            </div>
          </dl>
          <p>{alert.guidance.staffAlertMessage}</p>
        </article>
      )}
    </section>
  );
}
