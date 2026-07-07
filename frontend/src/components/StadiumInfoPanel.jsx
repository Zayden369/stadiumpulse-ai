import { MapPin } from "lucide-react";

export function StadiumInfoPanel({ zones }) {
  const visibleZones = zones.slice(0, 12);

  return (
    <section className="panel" aria-labelledby="stadium-panel-title">
      <div className="section-heading">
        <p className="eyebrow">Mock venue map</p>
        <h2 id="stadium-panel-title">Stadium zones</h2>
      </div>
      <div className="zone-grid">
        {visibleZones.map((zone) => (
          <article key={zone.id} className="zone-tile">
            <div>
              <MapPin aria-hidden="true" size={18} />
              <strong>{zone.name}</strong>
            </div>
            <span className={`crowd-pill crowd-${zone.crowdPercentage >= 80 ? "high" : zone.crowdPercentage >= 60 ? "medium" : "low"}`}>
              {zone.crowdPercentage}% crowd
            </span>
            <small>{zone.notes}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
