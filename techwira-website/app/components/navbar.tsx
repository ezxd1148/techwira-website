"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const NAV_ITEMS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Platforms", href: "#platforms" },
  { label: "Team", href: "#team" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-canvas">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 lg:px-12">
        {/* ── Wordmark (lowercase, left) ── */}
        <Link
          href="/"
          className="text-[14px] font-semibold leading-[1.43] text-ink no-underline"
        >
          techwira
        </Link>

        {/* ── Desktop menu (centred) ── */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="rounded-xs px-2 py-2 text-[14px] font-semibold leading-[1.43] text-ink-soft no-underline transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Right cluster ── */}
        <div className="flex items-center gap-4">
          <Link
            href="#cta"
            className="btn-primary hidden sm:inline-flex"
          >
            Get Started
          </Link>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center p-2 text-ink lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ── Mobile overlay ── */}
      {open && (
        <div className="border-t border-hairline bg-canvas lg:hidden">
          <ul className="flex flex-col px-6 py-4 gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xs px-2 py-3 text-[14px] font-semibold leading-[1.43] text-ink-soft no-underline transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="#cta"
                onClick={() => setOpen(false)}
                className="btn-primary w-full text-center"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
