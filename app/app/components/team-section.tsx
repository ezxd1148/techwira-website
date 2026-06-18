const TEAM = [
  {
    name: "Afdhal Saufi Bin Sabili",
    initials: "AS",
  },
  {
    name: "Ummu Ili Najla Binti Ab Basid",
    initials: "UN",
  },
  {
    name: "Julita Binti Sius",
    initials: "JS",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="bg-canvas py-section lg:py-section-lg">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* ── Editorial lockup ── */}
        <p className="text-eyebrow text-stone mb-4">TEAM</p>
        <h2 className="text-heading-md text-ink mb-4 max-w-[640px]">
          Meet the people behind TechWira.
        </h2>
        <p className="text-base leading-[1.5] text-graphite mb-16 max-w-[600px]">
          A small, focused team building AI tools for Malaysian e-commerce
          retailers — combining machine learning, full-stack engineering, and
          product thinking.
        </p>

        {/* ── Team grid ── */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="flex flex-col gap-4 p-6 border border-hairline-soft"
            >
              {/* Avatar placeholder — flat, no rounding */}
              <div className="flex h-16 w-16 items-center justify-center bg-hairline text-[13px] font-[450] leading-[1.3] tracking-[0.012em] uppercase text-slate">
                {member.initials}
              </div>
              <div>
                <h3 className="text-heading-sm text-ink">{member.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
