"use client";

import { useState } from "react";
import { BookOpen, Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D7] bg-[#FAF8F5]/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4E6B58] text-[#FAF8F5] shadow-xs">
            <BookOpen className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-[#1F2421]">
            StudyScribe
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-[#4D544F] transition-colors hover:text-[#1F2421] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4DFD7] bg-[#EDF3EE] px-2.5 py-1 text-[11px] font-medium text-[#3A5443] sm:px-3 sm:text-xs"
            title="Powered by Google Gemini Flash"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4E6B58]" aria-hidden="true" />
            <span>Powered by Gemini</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E0D7] bg-white text-[#2D332F] transition-colors hover:bg-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E0D7] bg-[#FAF8F5] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#343A35] transition-colors hover:bg-[#EFEBE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E6B58]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
