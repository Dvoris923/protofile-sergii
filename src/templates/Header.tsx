// components/Header.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin", "cyrillic"] });

const navigation = [
  { label: "Головна", href: "/" },
  { label: "Портфоліо", href: "/portfolio" },
  { label: "Альбоми", href: "/albums" },
  { label: "Калькулятор", href: "/calculator" },
  { label: "Сертифікат", href: "/certificate" },
  { label: "Відгуки", href: "/reviews" },
  { label: "Контакти", href: "/contacts" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hasSolidSurface = scrolled || menuOpen;

  return (
    <header
      className={`${manrope.className} fixed inset-x-0 top-0 z-50 text-[#f6f3ef] transition-all duration-500 ease-out ${
        hasSolidSurface
          ? "bg-[#313e4f]/95 shadow-md backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="flex h-20 items-center justify-between px-6 transition-all duration-300 md:px-10">
        <Link
          href="/"
          aria-label="На головну"
          className="transition-opacity duration-300 hover:opacity-85"
        >
          <Image
            src="/logo2.png"
            alt="Karnieienko Serhii"
            width={59}
            height={64}
            className="h-16 w-auto"
            priority
          />
        </Link>

        <nav aria-label="Головне меню" className="hidden items-center gap-6 xl:flex">
          {navigation.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="relative py-1 text-xs uppercase tracking-[0.18em] transition-opacity duration-300 hover:opacity-70"
            >
              {label}
            </Link>
          ))}

          <Link
            href="/contacts"
            className="ml-2 rounded-sm border border-[#f6f3ef]/60 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 hover:border-[#f6f3ef] hover:bg-[#f6f3ef] hover:text-[#313e4f]"
          >
            Записатися
          </Link>
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex size-11 flex-col items-center justify-center gap-1.5 transition-opacity duration-300 hover:opacity-75 xl:hidden"
        >
          <span
            className={`h-px w-6 bg-current transition-all duration-300 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-current transition-all duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-px w-6 bg-current transition-all duration-300 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Плавне розкриття мобільного меню */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-all duration-400 ease-out xl:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Мобільне меню"
          className="min-h-0 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/15 bg-[#313e4f]/95 px-6 py-6 backdrop-blur-md"
        >
          <ul className="grid gap-5">
            {navigation.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-xs uppercase tracking-[0.18em] transition-opacity duration-200 hover:opacity-70"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contacts"
                onClick={() => setMenuOpen(false)}
                className="inline-block rounded-sm border border-[#f6f3ef]/60 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-[#f6f3ef] hover:text-[#313e4f]"
              >
                Записатися
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}