import { RoutePlanner } from "../components/RoutePlanner.jsx";
import { StadiumInfoPanel } from "../components/StadiumInfoPanel.jsx";

export function FanNavigationPage({ zones, accessibilityMode }) {
  return (
    <div className="page-grid">
      <RoutePlanner zones={zones} accessibilityMode={accessibilityMode} />
      <StadiumInfoPanel zones={zones} />
    </div>
  );
}
