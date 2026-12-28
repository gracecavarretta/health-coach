import MetricCard from "../components/MetricCard";

export default function Fueling() {
  return (
    <>
      <header className="page-header">
        <h1>Fueling</h1>
        <p>Track meals, nutrition and hydration.</p>
      </header>

      <div className="metric-grid">
        <MetricCard title="Energy intake" value="—" unit="kcal" />
        <MetricCard title="Protein" value="—" unit="g" />
        <MetricCard title="Carbohydrates" value="—" unit="g" />
        <MetricCard title="Fat" value="—" unit="g" />
      </div>

      <section className="panel">
        <h2>Meal log</h2>
        <p>No meals logged yet.</p>
      </section>

      <section className="panel">
        <h2>Saved recipes</h2>
        <p>Your recipe collection will appear here.</p>
      </section>
    </>
  );
}