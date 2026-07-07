import {
  Accessibility,
  Bus,
  HeartPulse,
  Home,
  Leaf,
  Map,
  MessageSquare,
  ShieldAlert,
  Users
} from "lucide-react";

export const ROLES = ["Fan", "Volunteer", "Organizer", "Venue Staff", "Accessibility Support User"];

export const LANGUAGES = ["English", "Hindi", "Spanish", "French", "Arabic"];

export const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "navigation", label: "Navigation", icon: Map },
  { id: "operations", label: "Operations", icon: Users },
  { id: "accessibility", label: "Accessibility", icon: Accessibility },
  { id: "transport", label: "Transport", icon: Bus },
  { id: "sustainability", label: "Sustainability", icon: Leaf },
  { id: "emergency", label: "Emergency", icon: ShieldAlert }
];

export const QUICK_PROMPTS = [
  { role: "Fan", icon: MessageSquare, text: "How do I get to Gate B?" },
  { role: "Fan", icon: Map, text: "Which exit is least crowded?" },
  { role: "Volunteer", icon: Users, text: "What should volunteers focus on near Gate B?" },
  { role: "Organizer", icon: Users, text: "Suggest staff allocation for the next 30 minutes." },
  { role: "Organizer", icon: MessageSquare, text: "Generate an announcement for Gate B crowding." },
  { role: "Venue Staff", icon: HeartPulse, text: "Summarize current stadium issues." },
  { role: "Accessibility Support User", icon: Accessibility, text: "Find a low-crowd wheelchair route to the metro." }
];

export const ROLE_SUMMARIES = {
  Fan: "Public guidance for routes, queues, facilities, transport, and sustainability.",
  Volunteer: "Wayfinding support, queue help, and visible task priorities without private systems.",
  Organizer: "Operational summaries, crowd risk, staffing actions, and announcement support.",
  "Venue Staff": "Action-oriented incident, crowd, and safety guidance from mock operations data.",
  "Accessibility Support User": "Concise low-crowd, wheelchair-friendly, and support-desk guidance."
};
