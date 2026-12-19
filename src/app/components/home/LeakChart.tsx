/* Where each kind of follow-up stops on a long buying cycle. Qualitative, labelled as illustrative. */
// Where each kind of follow-up stops on a long buying cycle (0–100 = lead in → month 6+). Qualitative.
const lanes = [
  { who: 'Salesperson', note: 'Stops after a few days of silence', from: 0, to: 13, tone: 'muted' },
  { who: 'AI follow-up tools', note: 'Wind down after the first appointment ask', from: 0, to: 30, tone: 'muted' },
  { who: 'CRM rules', note: 'Move the lead to cold / lost', from: 0, to: 48, tone: 'muted', stop: true },
  { who: 'Your customer', note: 'Pauses, researches, comes back weeks or months later', from: 0, to: 100, tone: 'buyer' },
  { who: 'RADAR', note: 'Picks up where the others stop, and stays', from: 13, to: 100, tone: 'accent' },
] as const;
const axis = ['Lead in', 'Week 1', 'Month 1', 'Month 3', 'Month 6+'];


export default function LeakChart() {
  return (
    <>
      <div
        className="leak-chart"
        data-reveal
        role="img"
        aria-label="Timeline: salespeople stop after days, AI follow-up tools after the first weeks, CRM rules move leads to cold or lost around month one, while customers keep shopping for months. RADAR keeps following up through month six and beyond."
      >
        <div className="leak-axis" aria-hidden="true">
          <span />
          <div className="leak-axis-track">
            {axis.map((a, i) => (
              <span key={a} style={{ left: `${i * 25}%` }}>
                {a}
              </span>
            ))}
          </div>
        </div>
        {lanes.map((l, i) => (
          <div key={l.who} className={`leak-lane tone-${l.tone}`}>
            <div className="leak-who">
              <strong>{l.who}</strong>
              <span>{l.note}</span>
            </div>
            <div className="leak-track">
              <div
                className="leak-bar"
                style={{ left: `${l.from}%`, width: `${l.to - l.from}%`, transitionDelay: `${150 + i * 120}ms` }}
              />
              {'stop' in l && l.stop && (
                <span className="leak-stop" style={{ left: `${l.to}%` }}>
                  Cold / lost
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="chart-cap">Illustrative. Typical patterns, not measured from your store.</p>
    </>
  );
}
