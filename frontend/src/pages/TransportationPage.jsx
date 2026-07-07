import { Bus, Car, TrainFront } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../services/api.js";

function TransportIcon({ type }) {
  if (type === "metro") return <TrainFront aria-hidden="true" />;
  if (type === "parking" || type === "rideshare") return <Car aria-hidden="true" />;
  return <Bus aria-hidden="true" />;
}

export function TransportationPage({ accessibilityMode }) {
  const [options, setOptions] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    Promise.all([
      api.transportOptions(),
      api.transportRecommendations({ accessibilityMode, sustainabilityPreference: true })
    ])
      .then(([optionPayload, recommendationPayload]) => {
        if (!cancelled) {
          setOptions(optionPayload.options);
          setRecommendations(recommendationPayload.recommendations);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [accessibilityMode]);

  const best = recommendations[0];

  return (
    <section className="panel" aria-labelledby="transport-title">
      <div className="section-heading">
        <p className="eyebrow">Post-match movement</p>
        <h2 id="transport-title">Transportation support</h2>
      </div>
      {status === "loading" && <p className="status-text">Loading transport options...</p>}
      {status === "error" && <p className="error-text">Transport recommendations are unavailable right now.</p>}
      {best && (
        <article className="featured-recommendation">
          <TransportIcon type={best.type} />
          <div>
            <span>Best current option</span>
            <strong>{best.name}</strong>
            <p>{best.reason} {best.notes}</p>
          </div>
        </article>
      )}
      <div className="transport-grid">
        {options.map((option) => (
          <article key={option.id} className="transport-card">
            <TransportIcon type={option.type} />
            <strong>{option.name}</strong>
            <span>{option.status}</span>
            <p>{option.accessPoint} - {option.crowdPercentage}% crowd - emissions score {option.emissionsScore}</p>
            <small>{option.notes}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
