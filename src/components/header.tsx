"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Github, Linkedin, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { profile, navigation } from "@/data/profile";

const themes = [
  ["light", "Light", Sun],
  ["dark", "Dark", Moon],
  ["system", "System", Monitor],
] as const;

function Progress() {
  const { pending } = useLinkStatus();
  return pending ? (
    <span className="pending-link" role="status">
      <span className="sr-only">Loading page…</span>
    </span>
  ) : null;
}

export function Header() {
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState<"theme" | "nav" | null>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const picker = useRef<HTMLButtonElement>(null);
  const ref = useRef<HTMLElement>(null);
  function close() {
    setOpen(null);
  }
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        (open === "theme" ? picker : menu).current?.focus();
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  function links() {
    return navigation.map(({ href, label }) => (
      <Link
        key={href}
        href={href}
        onClick={close}
        aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}
      >
        {label}
        <Progress />
      </Link>
    ));
  }
  return (
    <header className="site-header" ref={ref}>
      <div className="wrap header-inner">
        <Link href="/" aria-label="EMK. Eoin Mc Keever home" className="wordmark" onClick={close}>
          EMK<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main">
          {links()}
        </nav>
        <div className="header-controls">
          <div className="networks">
            <a href={profile.github} aria-label="GitHub" className="icon">
              <Github />
            </a>
            <a href={profile.linkedin} className="icon" aria-label="LinkedIn">
              <Linkedin />
            </a>
          </div>
          <div className="theme-picker">
            <button
              ref={picker}
              type="button"
              className="icon"
              aria-label="Change colour theme"
              aria-expanded={open === "theme"}
              aria-controls="theme-options"
              onClick={() => setOpen(open === "theme" ? null : "theme")}
            >
              <Sun className="show-dark" />
              <Moon className="show-light" />
            </button>
            <div
              id="theme-options"
              role="group"
              aria-label="Colour theme"
              className="popover theme-options"
              hidden={open !== "theme"}
            >
              {themes.map(([id, text, Icon]) => (
                <button
                  type="button"
                  key={id}
                  data-mode={id}
                  aria-pressed={open === "theme" && id === theme}
                  onClick={() => {
                    setTheme(id);
                    close();
                    picker.current?.focus();
                  }}
                >
                  <Icon />
                  {text}
                  <Check className="tick" />
                </button>
              ))}
            </div>
          </div>
          <a className="button small cv" href={profile.cv} download>
            Download CV
            <ArrowUpRight />
          </a>
          <button
            ref={menu}
            className="icon menu-toggle"
            type="button"
            aria-expanded={open === "nav"}
            aria-controls="phone-nav"
            aria-label={open === "nav" ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(open === "nav" ? null : "nav")}
          >
            <Menu className="hamburger" />
            <X className="cross" />
          </button>
        </div>
        <nav
          id="phone-nav"
          aria-label="Mobile"
          className="popover mobile-nav"
          hidden={open !== "nav"}
        >
          <Link href="/" onClick={close}>
            Home
          </Link>
          {links()}
          <a href={profile.cv} download onClick={close}>
            Download CV
            <ArrowUpRight />
          </a>
        </nav>
      </div>
    </header>
  );
}
