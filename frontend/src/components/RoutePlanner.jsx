import { Navigation } from "lucide-react";
import { useMemo, useState } from "react";
import { api } from "../services/api.js";

export function RoutePlanner({ zones, accessibilityMode }) {
  const zoneNames = useMemo(() => zones.map((zone) => zone.name), [zones]);
  const [from, setFrom] = useState("Gate A");
  const [destination, setDestination] = useState("Metro Exit");
  const [lowCrowdPreference, setLowCrowdPreference] = useState(true);
  const [routes, setRoutes] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function planRoute(event) {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await api.route({
        from,
        destination,
        accessibilityMode,
        lowCrowdPreference
      });
      setRoutes(result.routes);
    } catch (err) {
      setRoutes([]);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="panel" aria-labelledby="route-planner-title">
      <div className="section-heading">
        <p className="eyebrow">Navigation module</p>
        <h2 id="route-planner-title">AI route suggestions</h2>
      </div>
      <form className="route-form" onSubmit={planRoute}>
        <label className="field">
          <span>Start</span>
          <select value={from} onChange={(event) => setFrom(event.target.value)}>
            {zoneNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Destination</span>
          <select value={destination} onChange={(event) => setDestination(event.target.value)}>
            {zoneNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="check-field">
          <input type="checkbox" checked={lowCrowdPreference} onChange={(event) => setLowCrowdPreference(event.target.checked)} />
          Prefer low-crowd route
        </label>
        <button type="submit" disabled={isLoading || zoneNames.length === 0}>
          <Navigation aria-hidden="true" size={18} />
          {isLoading ? "Planning" : "Plan route"}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}

      <div className="route-cards" aria-live="polite" aria-busy={isLoading}>
        {!isLoading && routes.length === 0 && !error && (
          <p className="status-text">Choose a start and destination, then plan a route to see crowd-aware recommendations.</p>
        )}
        {routes.map((route) => (
          <article key={route.id} className="route-card">
            <div className="route-card-top">
              <strong>{route.title}</strong>
              <span>{route.estimatedTimeMinutes} min</span>
            </div>
            <p>{route.path.join(" > ")}</p>
            <div className="route-meta">
              <span>{route.crowdLevel} crowd</span>
              <span>{route.accessibilityStatus}</span>
            </div>
            <small>{route.safetyNotes}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
