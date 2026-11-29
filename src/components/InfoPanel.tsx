import { useState } from "react";
import Markdown from "react-markdown";
import type { Components } from "react-markdown";
import { PANELS } from "../content/panels";
import { ChevronsLeftIcon, ChevronsRightIcon } from "./icons";

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="m-0 mb-3 font-fraktur font-normal text-[38px] lg:text-5xl leading-[1.05] dark:text-cream">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-5 mb-2 font-fraktur font-normal text-[28px] lg:text-[32px] leading-[1.1] dark:text-cream">{children}</h2>
  ),
  p: ({ children }) => <p className="m-0 mb-2.5">{children}</p>,
  strong: ({ children }) => <strong className="font-bold dark:text-cream">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="relative m-0 my-3 pl-6.5 italic text-base text-ink-soft dark:text-water before:absolute before:left-0 before:-top-1.5 before:content-['„'] before:not-italic before:text-[40px] before:leading-none before:text-gold">
      {children}
    </blockquote>
  ),
  ul: ({ children }) => (
    <ul className="m-0 mb-3 pl-6 list-disc marker:text-gold-dark dark:marker:text-gold">{children}</ul>
  ),
  li: ({ children }) => <li className="mb-1.5">{children}</li>,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-ink underline decoration-gold underline-offset-2 hover:text-gold-dark dark:text-cream dark:hover:text-gold-light"
    >
      {children}
    </a>
  ),
};

export default function InfoPanel() {
  const [open, setOpen] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const [activeId, setActiveId] = useState(PANELS[0].id);
  const panel = PANELS.find((p) => p.id === activeId) ?? PANELS[0];

  return (
    <aside
      aria-label="Panel informacyjny"
      className={`absolute z-1050 flex flex-col bg-paper/97 dark:bg-night/97 dark:text-mist transition-transform duration-300 ease-in-out inset-x-0 bottom-0 h-[55%] rounded-t-[20px] shadow-[0_-2px_12px_rgba(30,58,95,0.15)] lg:inset-x-auto lg:right-0 lg:top-5 lg:bottom-5 lg:h-auto lg:w-115 lg:rounded-t-none lg:rounded-l-[18px] lg:shadow-[-2px_0_12px_rgba(30,58,95,0.12)] ${
        open
          ? "translate-y-0 lg:translate-x-0"
          : "translate-y-[calc(100%-76px)] lg:translate-y-0 lg:translate-x-full"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Zwiń panel" : "Rozwiń panel"}
        aria-expanded={open}
        className="lg:hidden self-center shrink-0 grid place-items-center w-16 h-6"
      >
        <span className="w-10 h-1 rounded-full bg-ink/35 dark:bg-cream/35" />
      </button>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Zwiń panel" : "Rozwiń panel"}
        aria-expanded={open}
        className="hidden lg:grid absolute -left-4 top-7 place-items-center w-8 h-8 rounded-full bg-ink text-cream transition-colors hover:bg-ink-soft dark:bg-gold dark:text-ink dark:hover:bg-gold-light"
      >
        {open ? <ChevronsRightIcon /> : <ChevronsLeftIcon />}
      </button>

      <div
        role="tablist"
        aria-label="Zakładki panelu"
        className="shrink-0 flex gap-2 lg:gap-5.5 px-4 lg:pl-8 lg:pr-7 pt-0.5 lg:pt-5 overflow-x-auto text-sm lg:text-[15px] font-bold"
      >
        {PANELS.map((p) => {
          const selected = p.id === panel.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={selected}
              aria-controls="panel-content"
              onClick={() => {
                setActiveId(p.id);
                setOpen(true);
              }}
              className={`shrink-0 h-8.5 px-3.5 rounded-full lg:h-auto lg:px-0 lg:pb-2 lg:rounded-none lg:bg-transparent lg:dark:bg-transparent transition-colors ${
                selected
                  ? "bg-ink text-gold-light lg:text-gold-dark lg:shadow-[inset_0_-2px_0_var(--color-gold)] dark:bg-gold dark:text-ink lg:dark:text-gold-light"
                  : "bg-white/55 text-ink hover:text-gold-dark dark:bg-cream/10 dark:text-cream dark:hover:text-gold-light"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div
        key={panel.id}
        id="panel-content"
        role="tabpanel"
        aria-labelledby={`tab-${panel.id}`}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 lg:pl-8 lg:pr-7 lg:pt-5 lg:pb-6 font-press text-base lg:text-[17px] leading-[1.6]"
      >
        <Markdown components={markdownComponents}>{panel.content}</Markdown>
      </div>
    </aside>
  );
}