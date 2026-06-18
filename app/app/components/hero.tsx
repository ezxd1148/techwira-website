import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-scrim py-section-lg lg:py-[120px]">
      {/* Cinematic backdrop with dot-grid grain */}
      <div className="hero-cinematic absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="max-w-[720px]">
          {/* Eyebrow — uppercase, 70% opacity on dark */}
          <p className="text-eyebrow mb-4 text-on-primary/70">
            AI RETAIL INTELLIGENCE
          </p>

          {/* Display headline */}
          <h1 className="text-display text-on-primary mb-6">
            Smarter decisions,
            <br />
            without a data team.
          </h1>

          {/* Subtitle */}
          <p className="text-subtitle text-on-primary/80 mb-10 max-w-[560px]">
            TechWira helps Malaysian e-commerce retailers make smarter decisions
            through predictive AI and plain-English insights.
          </p>

          {/* CTA — button-primary-on-dark */}
          <Link href="#cta" className="btn-primary-on-dark">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
