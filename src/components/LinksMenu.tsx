import { useEffect, useRef, useState } from "react";
import { STORY_LINKS } from "../data/ui";
import { MenuIcon } from "./icons";

export default function LinksMenu({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        aria-label="Linki do opowiadania"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="grid place-items-center w-11 h-11 rounded-full transition-colors hover:bg-ink/10 dark:hover:bg-cream/10"
      >
        <MenuIcon />
      </button>
      {open && (
        <nav className="absolute right-0 top-full mt-2 w-48 py-2 rounded-xl bg-cream dark:bg-night shadow-[0_4px_14px_rgba(30,58,95,0.18)] text-[15px]">
          {STORY_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2.5 no-underline text-ink hover:bg-paper hover:text-gold-dark dark:text-cream dark:hover:bg-ink dark:hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}