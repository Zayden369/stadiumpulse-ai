import { Accessibility, CircleGauge, LifeBuoy } from "lucide-react";

export function AccessibilitySupportPage({ zones }) {
  const accessibleRestrooms = zones.filter((zone) => zone.type === "restroom" && zone.accessible);
  const supportZones = zones.filter((zone) => zone.id === "accessibility-desk" || zone.hasElevator);

  return (
    <section className="panel accessibility-page" aria-labelledby="accessibility-title">
      <div className="section-heading">
        <p className="eyebrow">Dedicated support mode</p>
        <h2 id="accessibility-title">Accessibility Support</h2>
      </div>
      <div className="support-grid">
        <article className="insight-card">
          <Accessibility aria-hidden="true" />
          <h3>Wheelchair-friendly routes</h3>
          <p>Recommended default: Gate C to Accessibility Desk to West Stands or Metro Exit for lower crowd movement.</p>
        </article>
        <article className="insight-card">
          <CircleGauge aria-hidden="true" />
          <h3>Low-crowd preference</h3>
          <p>Restrooms West and Gate C are the lowest-crowd accessible points in the current mock data.</p>
        </article>
        <article className="insight-card">
          <LifeBuoy aria-hidden="true" />
          <h3>Emergency assistance</h3>
          <p>Use the emergency panel or contact the nearest staff member. This demo does not call real emergency services.</p>
        </article>
      </div>

      <div className="access-list">
        <article>
          <h3>Accessible restrooms</h3>
          <ul>
            {accessibleRestrooms.map((zone) => (
              <li key={zone.id}>
                {zone.name}: {zone.crowdPercentage}% crowd
              </li>
            ))}
          </ul>
        </article>
        <article>
          <h3>Elevators and support points</h3>
          <ul>
            {supportZones.map((zone) => (
              <li key={zone.id}>
                {zone.name}: {zone.hasElevator ? "Elevator available" : "Support desk available"}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
