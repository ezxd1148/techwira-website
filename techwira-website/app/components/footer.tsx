import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    eyebrow: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Platforms", href: "#platforms" },
    ],
  },
  {
    eyebrow: "Company",
    links: [
      { label: "Team", href: "#team" },
      { label: "About", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    eyebrow: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-footer py-section lg:py-section-lg">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* ── Link grid ── */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6 mb-16">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.eyebrow} className="lg:col-span-2">
              <h4 className="text-micro-caps text-stone mb-4">
                {col.eyebrow}
              </h4>
              <ul className="flex flex-col gap-3 list-none p-0 m-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-base leading-[1.5] text-on-primary no-underline transition-opacity hover:opacity-70"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom strip ── */}
        <hr className="hairline-divider opacity-20 mb-8" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Wordmark — lowercase, left */}
          <span className="text-[14px] font-semibold leading-[1.43] text-on-primary">
            techwira
          </span>

          {/* Legal — right */}
          <div className="flex flex-wrap gap-6">
            <Link
              href="#"
              className="text-meta text-stone no-underline transition-opacity hover:opacity-70"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-meta text-stone no-underline transition-opacity hover:opacity-70"
            >
              Terms of Service
            </Link>
            <span className="text-meta text-stone">
              &copy; {new Date().getFullYear()} TechWira
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
