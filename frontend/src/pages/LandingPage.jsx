import { CalendarClock, ShieldCheck, Users } from "lucide-react";
import { RoleSelector } from "../components/RoleSelector.jsx";

export function LandingPage({ selectedRole, onRoleChange, eventSchedule, staffTasks }) {
  const event = eventSchedule[0];

  return (
    <div className="page-grid">
      <section className="command-hero panel">
        <div>
          <p className="eyebrow">World Cup 2026 stadium demo</p>
          <h1>Smart assistance for fans, volunteers, and venue teams</h1>
          <p>
            StadiumPulse AI grounds every response in mock venue data for navigation, crowd decisions, accessibility,
            transport, sustainability, and safety workflows.
          </p>
        </div>
        <div className="hero-metrics" aria-label="Current mock event status">
          <article>
            <CalendarClock aria-hidden="true" />
            <span>Kickoff</span>
            <strong>{event?.kickoffLocalTime ?? "19:00"}</strong>
          </article>
          <article>
            <Users aria-hidden="true" />
            <span>Expected attendance</span>
            <strong>{event?.expectedAttendance?.toLocaleString() ?? "68,200"}</strong>
          </article>
          <article>
            <ShieldCheck aria-hidden="true" />
            <span>AI mode</span>
            <strong>Mock safe</strong>
          </article>
        </div>
      </section>

      <RoleSelector selectedRole={selectedRole} onRoleChange={onRoleChange} />

      <section className="panel">
        <div className="section-heading">
          <p className="eyebrow">Priority tasks</p>
          <h2>Next best actions</h2>
        </div>
        <div className="task-list">
          {staffTasks.slice(0, 4).map((task) => (
            <article key={task.id}>
              <strong>{task.location}</strong>
              <span>{task.priority}</span>
              <p>{task.task}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
