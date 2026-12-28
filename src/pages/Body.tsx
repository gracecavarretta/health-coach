import MetricCard from "../components/MetricCard";

export default function Body() {
  return (
    <>
      <header className="page-header">
        <h1>Body</h1>
        <p>Monitor sleep, recovery and health trends.</p>
      </header>

      <div className="metric-grid">
        <MetricCard title="Sleep duration" value="—" unit="hrs" />
        <MetricCard title="HRV" value="—" unit="ms" />
        <MetricCard title="Resting heart rate" value="—" unit="bpm" />
        <MetricCard title="Recovery" value="—" />
      </div>

      <section className="panel">
        <h2>Health trends</h2>
        <p>Connect or import your health data.</p>
      </section>
    </>
  );
}