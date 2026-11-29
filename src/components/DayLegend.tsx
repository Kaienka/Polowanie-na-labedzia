import { DAYS } from "../map/days";

export default function DayLegend() {
  return (
    <div
      aria-label="Dni wizytacji"
      className="absolute z-1000 left-4 top-14 lg:top-auto lg:left-19 lg:bottom-5 flex items-center gap-3 h-11 px-3.5 rounded-xl bg-cream text-ink dark:bg-night dark:text-cream text-xs font-bold shadow-[0_1px_3px_rgba(30,58,95,0.2)]"
    >
      {Object.entries(DAYS).map(([name, d]) => (
        <span key={name} title={name} className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
          {d.short}
        </span>
      ))}
    </div>
  );
}