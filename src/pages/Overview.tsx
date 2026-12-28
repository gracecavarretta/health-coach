import MetricCard from "../components/MetricCard";
import { Moon, HeartPulse, Footprints, Dumbbell } from "lucide-react";

export default function Overview() {
  return (
    <>
      <header className="page-header">
        <h1>Good morning, Grace</h1>
        <p>Here's your daily health overview.</p>
      </header>

      <div className="metric-grid">
        <MetricCard title="Sleep" value="—" unit="hrs" icon={Moon} />
        <MetricCard title="Heart rate" value="—" unit="bpm" icon={HeartPulse} />
        <MetricCard title="Steps" value="—" icon={Footprints} />
        <MetricCard title="Workouts" value="—" icon={Dumbbell} />
      </div>

      <section className="panel">
        <h2>Daily insights</h2>
        <p>Connect your health data to get personalized insights.</p>
      </section>
    </>
  );
}