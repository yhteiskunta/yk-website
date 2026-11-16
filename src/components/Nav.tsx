"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Etusivu" },
  { href: "/tapahtumat", label: "Tapahtumat" },
  { href: "/toimijat", label: "Toimijat" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 flex h-nav items-center justify-end bg-black/90 px-gutter md:justify-center">
      {/* The big logo is already on the home page */}
      <Link
        href="/"
        aria-label="Etusivu"
        className={`absolute top-1/2 left-gutter flex -translate-y-1/2 ${isHome ? "invisible" : ""}`}
      >
        <Image
          src="/logo.png"
          alt="Akateemisen yhteiskunnan tunnus"
          width={828}
          height={1216}
          className="h-9 w-auto"
        />
      </Link>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={open ? "Sulje valikko" : "Avaa valikko"}
        className="group z-10 flex size-10 cursor-pointer flex-col justify-center gap-1.5 md:hidden"
      >
        <span className="block h-0.5 bg-fg transition-transform duration-400 ease-soft group-aria-expanded:translate-y-1 group-aria-expanded:rotate-45" />
        <span className="block h-0.5 bg-fg transition-transform duration-400 ease-soft group-aria-expanded:-translate-y-1 group-aria-expanded:-rotate-45" />
      </button>

      <nav
        id="nav-links"
        className={`fixed inset-0 flex flex-col items-center justify-center gap-7 bg-black transition-opacity duration-400 md:static md:flex-row md:gap-[clamp(20px,3vw,44px)] md:bg-transparent md:opacity-100 md:pointer-events-auto ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={pathname === href ? "page" : undefined}
            className="border-b border-transparent py-1 text-[1.6rem] font-bold no-underline transition-colors duration-300 hover:border-fg aria-[current=page]:border-fg md:text-[1.05rem]"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
