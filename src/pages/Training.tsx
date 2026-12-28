import MetricCard from "../components/MetricCard";

export default function Training() {
  return (
    <>
      <header className="page-header">
        <h1>Training</h1>
        <p>Plan workouts and track your strength progression.</p>
      </header>

      <div className="metric-grid">
        <MetricCard title="Weekly workouts" value="—" />
        <MetricCard title="Training volume" value="—" unit="lb" />
        <MetricCard title="Completed sets" value="—" />
      </div>

      <section className="panel">
        <h2>Today's workout</h2>
        <p>No workout scheduled.</p>
      </section>

      <section className="panel">
        <h2>Weekly training plan</h2>
        <p>Your workout schedule will appear here.</p>
      </section>
    </>
  );
}