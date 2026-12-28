"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MENU } from "@/lib/menu";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (path === href ? ("page" as const) : undefined);

  return (
    <header>
      <div className="bar">
        <Link href="/" aria-label="ACHN home">
          <Image src="/img/achn-logo.svg" width={172} height={59} alt="ACHN, Africa Consumer Health Network" preload unoptimized />
        </Link>
        <button ref={button} className="btn line" id="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : undefined} onClick={() => setOpen(false)}>
          {MENU.map(([href, label]) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
          <Link className="btn go" href="/register" aria-current={current("/register")}>Register your company</Link>
        </nav>
      </div>
    </header>
  );
}
