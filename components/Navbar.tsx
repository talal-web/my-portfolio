"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname(); // current route
  const [scrolled, setScrolled] = useState(false);

  // Scroll background effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 top-0 left-0 transition-all ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Name */}
        <Link href="/" className="text-2xl font-bold text-primary">
          Talal Malik
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`relative text-heading font-medium transition-all hover:text-primary ${
                  pathname === item.href ? "text-primary" : ""
                }`}
              >
                {item.name}
                {pathname === item.href && (
                  <span className="absolute left-0 -bottom-1 w-full h-1 bg-primary rounded-full" />
                )}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/Talal-Malik-CV.pdf"
              download="Talal-Malik-CV.pdf"
              className="rounded-lg border border-primary px-4 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
            >
              CV
            </a>
          </li>
        </ul>

        {/* Mobile menu toggle */}
        <MobileMenu pathname={pathname} />
      </div>
    </nav>
  );
}

// Mobile menu
function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="text-heading text-2xl focus:outline-none"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <ul className="absolute right-0 top-full mt-2 w-40 bg-card border border-border rounded-lg shadow-lg py-2 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2 text-heading hover:bg-primary hover:text-white rounded-md ${
                  pathname === item.href ? "bg-primary/10 text-primary" : ""
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/Talal-Malik-CV.pdf"
              download="Talal-Malik-CV.pdf"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 font-semibold text-primary hover:bg-primary hover:text-white rounded-md"
            >
              Download CV
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}
