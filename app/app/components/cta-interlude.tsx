import Link from "next/link";

export default function CtaInterlude() {
  return (
    <section id="cta" className="bg-canvas py-section lg:py-section-lg">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* Contained dark panel with rounded-lg corners */}
        <div className="cta-interlude relative overflow-hidden px-8 py-16 lg:px-16 lg:py-24">
          {/* Dot-grid grain overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 max-w-[600px]">
            <p className="text-eyebrow text-on-primary/70 mb-4">
              GET STARTED
            </p>
            <h2 className="text-display text-on-primary mb-6">
              Ready to recover your lost revenue?
            </h2>
            <p className="text-subtitle text-on-primary/80 mb-10">
              Stop watching 20–30% of your revenue walk out the door. TechWira
              plugs the leaks — no data team needed.
            </p>
            <Link href="#" className="btn-primary-on-dark">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
