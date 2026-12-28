import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  icon?: LucideIcon;
}

export default function MetricCard({
  title,
  value,
  unit,
  subtitle,
  icon: Icon,
}: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <span>{title}</span>
        {Icon && <Icon size={20} />}
      </div>

      <div className="metric-value">
        {value}
        {unit && <span className="metric-unit">{unit}</span>}
      </div>

      {subtitle && <p className="metric-subtitle">{subtitle}</p>}
    </div>
  );
}