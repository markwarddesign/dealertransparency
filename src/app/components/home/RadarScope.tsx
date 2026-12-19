/**
 * Hero instrument: a radar scope where each blip is a lead sitting in the
 * cold / lost pool. Distance from centre = time since last contact.
 * The sweep is pure CSS (conic gradient + rotate); each blip lights up as
 * the sweep's leading edge passes its bearing.
 */

const SWEEP_S = 6;

type Blip = { angle: number; r: number; caught?: boolean };

// angle: degrees clockwise from 12 o'clock · r: 0–1 of scope radius
const blips: Blip[] = [
  { angle: 22, r: 0.78, caught: true },
  { angle: 58, r: 0.46 },
  { angle: 96, r: 0.88 },
  { angle: 131, r: 0.62, caught: true },
  { angle: 167, r: 0.33 },
  { angle: 204, r: 0.84 },
  { angle: 238, r: 0.55, caught: true },
  { angle: 271, r: 0.7 },
  { angle: 309, r: 0.4 },
  { angle: 338, r: 0.9 },
  { angle: 75, r: 0.68 },
  { angle: 189, r: 0.6 },
  { angle: 287, r: 0.86, caught: true },
];

const rings = [
  { r: 0.25, label: 'Week 1' },
  { r: 0.5, label: 'Month 1' },
  { r: 0.75, label: 'Month 3' },
  { r: 1, label: 'Month 6+' },
];

export default function RadarScope() {
  const C = 200; // centre in a 400×400 viewBox
  const R = 188;

  return (
    <figure className="scope" aria-label="Illustration: RADAR sweeping a dealership's cold and lost lead pool">
      <div className="scope-disc">
        <svg viewBox="0 0 400 400" className="scope-grid" aria-hidden="true">
          {rings.map((ring) => (
            <circle key={ring.r} cx={C} cy={C} r={R * ring.r} className="scope-ring" />
          ))}
          <line x1={C} y1={C - R} x2={C} y2={C + R} className="scope-axis" />
          <line x1={C - R} y1={C} x2={C + R} y2={C} className="scope-axis" />
          {Array.from({ length: 72 }).map((_, i) => {
            const a = (i * 5 * Math.PI) / 180;
            const long = i % 6 === 0;
            const r1 = R - (long ? 10 : 5);
            return (
              <line
                key={i}
                x1={C + Math.sin(a) * r1}
                y1={C - Math.cos(a) * r1}
                x2={C + Math.sin(a) * R}
                y2={C - Math.cos(a) * R}
                className={long ? 'scope-tick scope-tick-long' : 'scope-tick'}
              />
            );
          })}
          {rings.map((ring) => (
            <text key={ring.label} x={C + 6} y={C - R * ring.r + 14} className="scope-ring-label">
              {ring.label}
            </text>
          ))}
        </svg>

        <div className="scope-sweep" style={{ animationDuration: `${SWEEP_S}s` }} aria-hidden="true" />

        {blips.map((b, i) => {
          const a = (b.angle * Math.PI) / 180;
          const x = 50 + Math.sin(a) * b.r * 47;
          const y = 50 - Math.cos(a) * b.r * 47;
          return (
            <span
              key={i}
              className={b.caught ? 'scope-blip is-caught' : 'scope-blip'}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                animationDuration: `${SWEEP_S}s`,
                animationDelay: `${(b.angle / 360) * SWEEP_S - SWEEP_S}s`,
              }}
              aria-hidden="true"
            />
          );
        })}

        <span className="scope-core" aria-hidden="true" />

        <div className="scope-tag scope-tag-a" aria-hidden="true">
          <span className="scope-tag-dot" />
          <span>
            <strong>Marked lost · month 2</strong>
            <em>Re-engaged by RADAR</em>
          </span>
        </div>
        <div className="scope-tag scope-tag-b" aria-hidden="true">
          <span className="scope-tag-dot" />
          <span>
            <strong>No reply · 94 days</strong>
            <em>Back in market</em>
          </span>
        </div>
      </div>
      <figcaption className="scope-caption">
        Illustration · each blip is a lead in your cold/lost pool. Distance from centre = time since last contact.
      </figcaption>
    </figure>
  );
}
