import { Megaphone, RadioTower } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../services/api.js";

function riskClass(riskLevel) {
  return riskLevel === "High" ? "risk-high" : riskLevel === "Moderate" ? "risk-medium" : "risk-low";
}

export function OperationsDashboard() {
  const [metrics, setMetrics] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    Promise.all([api.crowd(), api.operationsSummary()])
      .then(([crowd, operations]) => {
        if (!cancelled) {
          setMetrics(crowd.metrics);
          setRecommendations(crowd.recommendations);
          setSummary(operations.text);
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
    <section className="panel" aria-labelledby="ops-title">
      <div className="section-heading">
        <p className="eyebrow">Decision support</p>
        <h2 id="ops-title">Crowd management dashboard</h2>
      </div>

      {status === "loading" && <p>Loading crowd metrics...</p>}
      {status === "error" && <p className="error-text">Operations data is unavailable.</p>}

      <div className="metric-grid">
        {metrics.map((metric) => (
          <article key={metric.zoneId} className="metric-card">
            <div className="metric-title">
              <strong>{metric.zoneName}</strong>
              <span className={`risk-pill ${riskClass(metric.riskLevel)}`}>{metric.riskLevel}</span>
            </div>
            <dl>
              <div>
                <dt>Crowd</dt>
                <dd>{metric.crowdPercentage}%</dd>
              </div>
              <div>
                <dt>Wait</dt>
                <dd>{metric.waitTimeMinutes} min</dd>
              </div>
              <div>
                <dt>Lanes</dt>
                <dd>{metric.lanesOpen}</dd>
              </div>
            </dl>
            <p>{metric.recommendedAction}</p>
          </article>
        ))}
      </div>

      <div className="ops-columns">
        <article className="insight-card">
          <RadioTower aria-hidden="true" />
          <h3>AI operations summary</h3>
          <p>{summary}</p>
        </article>
        <article className="insight-card">
          <Megaphone aria-hidden="true" />
          <h3>Recommended actions</h3>
          <ul>
            {recommendations.slice(0, 5).map((item) => (
              <li key={`${item.zoneName}-${item.action}`}>
                <strong>{item.priority}</strong> {item.action}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
