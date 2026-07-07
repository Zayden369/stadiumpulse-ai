import { useEffect, useMemo, useState } from "react";
import { AppShell } from "./components/AppShell.jsx";
import { ChatAssistant } from "./components/ChatAssistant.jsx";
import { EmergencyPanel } from "./components/EmergencyPanel.jsx";
import { useBootstrapData } from "./hooks/useBootstrapData.js";
import { AccessibilitySupportPage } from "./pages/AccessibilitySupportPage.jsx";
import { FanNavigationPage } from "./pages/FanNavigationPage.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { OperationsPage } from "./pages/OperationsPage.jsx";
import { SustainabilityPage } from "./pages/SustainabilityPage.jsx";
import { TransportationPage } from "./pages/TransportationPage.jsx";

export function App() {
  const { data, status, error } = useBootstrapData();
  const [currentPage, setCurrentPage] = useState("home");
  const [role, setRole] = useState("Fan");
  const [language, setLanguage] = useState("English");
  const [accessibilityMode, setAccessibilityMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("high-contrast", highContrast);
    document.body.classList.toggle("large-text", largeText);
    document.documentElement.dir = language === "Arabic" ? "rtl" : "ltr";
  }, [highContrast, language, largeText]);

  useEffect(() => {
    if (role === "Accessibility Support User") {
      setAccessibilityMode(true);
      setCurrentPage("accessibility");
    }
  }, [role]);

  const page = useMemo(() => {
    if (status === "loading") {
      return <section className="panel"><p>Loading StadiumPulse data...</p></section>;
    }

    if (status === "error") {
      return <section className="panel"><p className="error-text">Unable to load mock data: {error}</p></section>;
    }

    switch (currentPage) {
      case "navigation":
        return <FanNavigationPage zones={data.zones} accessibilityMode={accessibilityMode} />;
      case "operations":
        return <OperationsPage />;
      case "accessibility":
        return <AccessibilitySupportPage zones={data.zones} />;
      case "transport":
        return <TransportationPage accessibilityMode={accessibilityMode} />;
      case "sustainability":
        return <SustainabilityPage />;
      case "emergency":
        return <EmergencyPanel role={role} />;
      default:
        return (
          <LandingPage
            selectedRole={role}
            onRoleChange={setRole}
            eventSchedule={data.eventSchedule}
            staffTasks={data.staffTasks}
          />
        );
    }
  }, [accessibilityMode, currentPage, data, error, role, status]);

  return (
    <AppShell
      currentPage={currentPage}
      onPageChange={setCurrentPage}
      language={language}
      onLanguageChange={setLanguage}
      accessibilityMode={accessibilityMode}
      highContrast={highContrast}
      largeText={largeText}
      onAccessibilityMode={setAccessibilityMode}
      onHighContrast={setHighContrast}
      onLargeText={setLargeText}
    >
      <div className="workspace-layout">
        <div className="workspace-main">{page}</div>
        <ChatAssistant role={role} language={language} zones={data.zones} accessibilityMode={accessibilityMode} />
      </div>
    </AppShell>
  );
}
