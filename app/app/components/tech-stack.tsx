const TECH = [
  {
    name: "FastAPI",
    description: "High-performance Python backend serving model predictions and API endpoints with sub-100ms latency.",
  },
  {
    name: "Streamlit",
    description: "Clean, reactive dashboard that surfaces insights without a single line of code from the user.",
  },
  {
    name: "XGBoost",
    description: "Gradient-boosted classification models powering the Abandonment Predictor with high precision.",
  },
  {
    name: "Prophet",
    description: "Time-series forecasting engine behind the 30/60/90-day Cash Flow Forecaster.",
  },
  {
    name: "LLM Insight Layer",
    description: "Translates raw model output into plain-English business recommendations — no queries needed.",
  },
  {
    name: "Python",
    description: "The unifying language across the entire stack, from data pipelines to model serving.",
  },
];

export default function TechStack() {
  return (
    <section id="how-it-works" className="bg-canvas py-section lg:py-section-lg">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* ── Editorial lockup ── */}
        <p className="text-eyebrow text-stone mb-4">TECH STACK</p>
        <h2 className="text-heading-md text-ink mb-4 max-w-[640px]">
          Built with modern tools, delivered with zero complexity.
        </h2>
        <p className="text-base leading-[1.5] text-graphite mb-16 max-w-[600px]">
          Every component of TechWira runs on proven, production-grade
          technology — so retailers never have to think about what&apos;s under
          the hood.
        </p>

        {/* ── 3-column tech grid ── */}
        <div className="grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {TECH.map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col gap-3 bg-canvas p-6"
            >
              <h3 className="text-heading-sm text-ink">{tech.name}</h3>
              <p className="text-body-tight text-graphite">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
