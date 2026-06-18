import {
  Activity,
  AlertTriangle,
  ShoppingBag,
  LineChart,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: Activity,
    title: "Behavior Analyzer",
    tag: "SIGNALS",
    description:
      "Tracks and processes user interaction signals across your store — page views, time-on-page, scroll depth, and click patterns — building a real-time behavioural profile for every visitor.",
  },
  {
    icon: AlertTriangle,
    title: "Abandonment Predictor",
    tag: "MODEL A",
    description:
      "Flags at-risk carts before they drop. Using XGBoost classification on historical checkout data, it identifies abandonment patterns and surfaces them before the customer leaves.",
  },
  {
    icon: ShoppingBag,
    title: "Product Recommender",
    tag: "MODEL B",
    description:
      "Delivers personalised product suggestions per customer based on browsing behaviour, purchase history, and similarity embeddings — turning casual browsers into buyers.",
  },
  {
    icon: LineChart,
    title: "Cash Flow Forecaster",
    tag: "MODEL C",
    description:
      "Projects revenue 30, 60, and 90 days ahead using Prophet time-series forecasting. No spreadsheets, no manual data entry — just forward-looking clarity.",
  },
  {
    icon: Sparkles,
    title: "LLM Insight Layer",
    tag: "INSIGHTS",
    description:
      "Translates every model output into plain-English business insights. No dashboards to interpret, no queries to write — just actionable answers in words you understand.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-canvas py-section lg:py-section-lg">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* ── Editorial lockup ── */}
        <p className="text-eyebrow text-stone mb-4">FEATURES</p>
        <h2 className="text-heading-md text-ink mb-4 max-w-[640px]">
          Five components, one platform.
        </h2>
        <p className="text-base leading-[1.5] text-graphite mb-16 max-w-[600px]">
          From behaviour tracking to plain-English reports — every piece works
          together to surface the insights that matter.
        </p>

        {/* ── Research-card grid (5/7 split pattern) ── */}
        <div className="flex flex-col">
          {FEATURES.map((feature, i) => (
            <div key={feature.title}>
              {i > 0 && <hr className="hairline-divider" />}
              <div className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-12">
                {/* Left: icon/thumbnail (5 cols) */}
                <div className="lg:col-span-5">
                  <div className="media-thumb flex items-center justify-center">
                    <feature.icon
                      size={48}
                      className="text-ink/20"
                      strokeWidth={1}
                    />
                  </div>
                </div>

                {/* Right: text block (7 cols) */}
                <div className="flex flex-col justify-center lg:col-span-7">
                  <div className="flex items-center gap-3 mb-3">
                    {/* Micro-caps tag pill */}
                    <span className="text-micro-caps text-slate rounded-full border border-hairline-soft px-2 py-[2px]">
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="text-heading-sm text-ink mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-base leading-[1.5] text-graphite max-w-[520px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
