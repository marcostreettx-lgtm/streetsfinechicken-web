import { HOURS, formatTime } from "@/data/site.ts";

export function Hours({ className = "hours" }: { className?: string }) {
  return (
    <dl className={className}>
      {HOURS.map((h) => (
        <div key={h.label}>
          <dt>{h.label}</dt>
          <dd>
            {formatTime(h.opens)} – {formatTime(h.closes)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
