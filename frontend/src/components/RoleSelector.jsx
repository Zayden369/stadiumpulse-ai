import { ROLES } from "../constants/appConstants.js";

export function RoleSelector({ selectedRole, onRoleChange }) {
  return (
    <section className="panel" aria-labelledby="role-selector-title">
      <div className="section-heading">
        <p className="eyebrow">Assistant context</p>
        <h2 id="role-selector-title">Choose your role</h2>
      </div>
      <div className="role-grid" role="radiogroup" aria-label="Select assistant role">
        {ROLES.map((role) => (
          <button
            key={role}
            className={`role-card ${selectedRole === role ? "is-selected" : ""}`}
            type="button"
            role="radio"
            aria-checked={selectedRole === role}
            onClick={() => onRoleChange(role)}
          >
            <span>{role}</span>
            <small>
              {role === "Fan" && "Routes, restrooms, transport"}
              {role === "Volunteer" && "Tasks, wayfinding, crowd help"}
              {role === "Organizer" && "Risk, staffing, announcements"}
              {role === "Venue Staff" && "Actions, incidents, safety"}
              {role === "Accessibility Support User" && "Low-crowd accessible guidance"}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}
