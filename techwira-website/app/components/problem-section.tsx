import { ShoppingCart, TrendingDown, Users } from "lucide-react";

const PROBLEMS = [
  {
    icon: ShoppingCart,
    title: "~70% cart abandonment",
    description:
      "Carts are abandoned every day with no automated recovery system in place. That's lost revenue sitting in your store right now.",
  },
  {
    icon: TrendingDown,
    title: "No cash flow visibility",
    description:
      "You can't see beyond the current week. Without forward-looking forecasts, budgeting and inventory planning become guesswork.",
  },
  {
    icon: Users,
    title: "No personalised recommendations",
    description:
      "Every customer sees the same store. Without tailored product suggestions, you miss the cross-sell and upsell opportunities that drive repeat purchases.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-canvas py-section lg:py-section-lg">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* ── Editorial lockup ── */}
        <p className="text-eyebrow text-stone mb-4">THE PROBLEM</p>
        <h2 className="text-heading-md text-ink mb-4 max-w-[640px]">
          20–30% of potential revenue quietly walks out the door.
        </h2>
        <p className="text-base leading-[1.5] text-graphite mb-12 max-w-[600px]">
          Three silent leaks cost Malaysian e-commerce retailers nearly a third
          of their revenue — every single month. TechWira closes every one of
          them.
        </p>

        {/* ── Three-column problem grid ── */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROBLEMS.map((problem) => (
            <div
              key={problem.title}
              className="flex flex-col gap-4 p-0"
            >
              <problem.icon
                size={28}
                className="text-ink"
                strokeWidth={1.5}
              />
              <h3 className="text-heading-sm text-ink">{problem.title}</h3>
              <p className="text-base leading-[1.5] text-graphite">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
