"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SHOP_URL, SOCIALS } from "./constants";

function Logo() {
  return (
    <a href="#" aria-label="More Nutrition home" className="font-display text-3xl leading-none tracking-wide text-brand">
      MORE
    </a>
  );
}

function Socials({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="grid size-9 place-items-center rounded-full bg-blush transition hover:scale-110"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- remote placeholder SVG */}
            <img src={s.icon} alt="" className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full bg-cream px-4 py-2 transition-shadow md:px-6 ${
          scrolled ? "shadow-lg shadow-brand-deep/15" : ""
        }`}
      >
        <Socials className="hidden lg:flex lg:w-1/3" />

        <div className="lg:flex lg:w-1/3 lg:justify-center">
          <Logo />
        </div>

        <div className="hidden items-center justify-end gap-6 md:flex lg:w-1/3">
          <ul className="flex gap-5 text-sm font-semibold">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-brand">{l.label}</a>
              </li>
            ))}
          </ul>
          <a
            href={SHOP_URL}
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Shop all
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-full bg-brand text-white md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-7xl rounded-3xl bg-cream p-6 shadow-xl md:hidden">
          <ul className="flex flex-col gap-4 font-display text-3xl uppercase">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="hover:text-brand">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between">
            <Socials />
            <a href={SHOP_URL} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white">
              Shop all
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
