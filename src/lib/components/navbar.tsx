"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, siteInfo } from "@/lib/data";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={pathname === "/" && !open && !scrolled ? "mast clear" : "mast"}
      onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <div className="wrap flex h-[74px] items-center justify-between">
        <Link className="script" href="/" onClick={() => setOpen(false)}>{siteInfo.name}</Link>
        <nav id="links" className={open ? "expanded" : ""}>
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <a className="glass ml-auto md:ml-0" href={`tel:${siteInfo.phone}`} aria-label="Call the bakery">
          <Phone size={16}/><span className="hidden sm:inline">Call us</span>
        </a>
        <button className="ml-3 p-2 md:hidden" aria-controls="links" aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
