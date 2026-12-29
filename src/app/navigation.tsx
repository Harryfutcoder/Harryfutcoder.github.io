"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

const links = [
  ["about", "About"],
  ["education", "Education"],
  ["research", "Research"],
  ["publications", "Publications"],
  ["beyond-code", "Beyond Code"],
] as const;

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // The theme still applies when the browser blocks storage.
  }
}

export function Navigation() {
  const [current, setCurrent] = useState("about");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = [...links.map(([id]) => id), "contact"]
      .map(id => document.getElementById(id))
      .filter(section => section !== null);

    const trackSection = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter(section => section.getBoundingClientRect().top <= 140);
      setCurrent(atEnd ? "contact" : visible.at(-1)?.id ?? "about");
    };

    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="masthead" ref={header}>
      <div className="wrap nav-bar">
        <a href="#about" className="wordmark" onClick={() => setOpen(false)}>
          Dongsheng Hou
        </a>
        <div className="nav-actions">
          <button className="theme-button" aria-label="Toggle dark mode" onClick={toggleTheme}>
            <Icon name="moon" className="dark:hidden" />
            <Icon name="sun" className="hidden dark:block" />
          </button>
          <a href="#contact" className="contact-link" onClick={() => setOpen(false)}>
            Contact
          </a>
          <button ref={menuButton} className="menu-button" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} size={21} />
          </button>
        </div>
        <nav id="navigation" className={open ? "nav-links is-open" : "nav-links"} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === current ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="menu-contact" href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
