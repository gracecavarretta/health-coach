import MetricCard from "../components/MetricCard";

export default function Cardio() {
  return (
    <>
      <header className="page-header">
        <h1>Cardio</h1>
        <p>Track endurance and activity trends.</p>
      </header>

      <div className="metric-grid">
        <MetricCard title="Distance" value="—" unit="mi" />
        <MetricCard title="Active minutes" value="—" unit="min" />
        <MetricCard title="Average pace" value="—" />
      </div>

      <section className="panel">
        <h2>Recent activities</h2>
        <p>No activities recorded yet.</p>
      </section>
    </>
  );
}