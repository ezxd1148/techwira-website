import { Store, Globe } from "lucide-react";

const PLATFORMS = [
  { name: "Shopify", icon: Store },
  { name: "WooCommerce", icon: Store },
  { name: "Shopee", icon: Globe },
  { name: "Lazada", icon: Globe },
];

export default function TargetUsers() {
  return (
    <section id="platforms" className="bg-canvas py-section lg:py-section-lg">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* ── Editorial lockup ── */}
        <p className="text-eyebrow text-stone mb-4">WHO IT&apos;S FOR</p>
        <h2 className="text-heading-md text-ink mb-4 max-w-[640px]">
          E-commerce retailers. No data team required.
        </h2>
        <p className="text-base leading-[1.5] text-graphite mb-16 max-w-[600px]">
          Designed for small and mid-sized Malaysian retailers selling on the
          platforms they already use. Business owners with no technical
          background — and no dedicated data team — get actionable answers
          without touching a spreadsheet.
        </p>

        {/* ── Platform grid (flat, no rounding, evenly spaced) ── */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.name}
              className="flex flex-col items-start gap-4 p-6 border border-hairline-soft"
            >
              <platform.icon
                size={28}
                className="text-ink"
                strokeWidth={1.5}
              />
              <span className="text-heading-sm text-ink">{platform.name}</span>
            </div>
          ))}
        </div>

        {/* ── Bottom note ── */}
        <p className="text-meta text-stone mt-8 max-w-[560px]">
          Built for real-time, daily decision-making. Forward-looking
          forecasting meets plain-English reporting — no dashboards, no queries,
          no spreadsheets.
        </p>
      </div>
    </section>
  );
}
