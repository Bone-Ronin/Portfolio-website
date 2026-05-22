"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = ["Projects", "Writing", "About"] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <>
      <header className={`nav-header${scrolled ? " scrolled" : ""}`}>
        <Link href="/" className="nav-logo">KP</Link>

        {/* Desktop links */}
        <nav className="hidden md:flex" style={{ gap: 32 }}>
          {links.map((l) => (
            <Link key={l} href={`/${l.toLowerCase()}`} className="nav-link">{l}</Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`hamburger md:hidden${open ? " open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </header>

      {/* Mobile drawer */}
      <div className={`nav-drawer md:hidden${open ? " open" : ""}`}>
        {links.map((l) => (
          <Link key={l} href={`/${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</Link>
        ))}
      </div>
    </>
  );
}
