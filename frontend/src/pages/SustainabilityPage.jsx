import { Droplets, Leaf, Recycle } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../services/api.js";

export function SustainabilityPage() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    api
      .sustainability()
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="panel" aria-labelledby="sustainability-title">
      <div className="section-heading">
        <p className="eyebrow">Sustainability assistant</p>
        <h2 id="sustainability-title">Lower-impact matchday choices</h2>
      </div>
      {status === "loading" && <p className="status-text">Loading sustainability recommendations...</p>}
      {status === "error" && <p className="error-text">Sustainability recommendations are unavailable right now.</p>}
      {data && (
        <>
          <article className="sustainability-score">
            <Leaf aria-hidden="true" />
            <div>
              <span>Recommendation score</span>
              <strong>{data.score}/100</strong>
            </div>
          </article>
          <div className="support-grid">
            <article className="insight-card">
              <Droplets aria-hidden="true" />
              <h3>Water refill</h3>
              <p>{data.nearestWaterRefill}</p>
            </article>
            <article className="insight-card">
              <Recycle aria-hidden="true" />
              <h3>Waste sorting</h3>
              <p>{data.wasteSortingPoint}</p>
            </article>
            <article className="insight-card">
              <Leaf aria-hidden="true" />
              <h3>Public transport</h3>
              <p>{data.publicTransportPreference}</p>
            </article>
          </div>
          <ul className="suggestion-list">
            {data.suggestions.map((suggestion) => (
              <li key={suggestion}>{suggestion}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
