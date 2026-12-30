import { Counter } from "@/components/animations/Counter";
import { stats } from "@/config/stats";

export function StatsRow() {
  if (stats.length === 0) return null;
  return (
    <div>
      <dl className="grid grid-cols-1 gap-10 border-t border-line pt-10 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="order-1 font-serif text-[clamp(3.5rem,2.5rem+4vw,6.5rem)] leading-none tracking-tight">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
            <dt className="t-eyebrow mt-3 text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
