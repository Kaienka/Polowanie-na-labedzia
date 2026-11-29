import type { LayerVisibility } from "../types";
import { LAYER_TOGGLES, STORY_LINKS } from "../data/ui";
import { FeatherIcon } from "./icons";
import LinksMenu from "./LinksMenu";

type Props = {
  layers: LayerVisibility;
  onToggle: (key: keyof LayerVisibility) => void;
};

export default function Header({ layers, onToggle }: Props) {
  return (
    <header className="relative z-1100 shrink-0 h-14 lg:h-16 flex items-center justify-between gap-6 pl-4 pr-2 lg:px-6 bg-bar shadow-[0_1px_0_rgba(30,58,95,0.12)] dark:bg-ink dark:text-cream dark:shadow-[0_1px_0_rgba(0,0,0,0.3)]">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="text-gold-dark dark:text-gold">
          <FeatherIcon />
        </span>
        <span className="font-fraktur text-[22px] lg:text-[28px] leading-none truncate">
          Polowanie na łabędzia
        </span>
      </div>

      <nav aria-label="Linki do opowiadania" className="hidden xl:flex gap-5 text-[15px]">
        {STORY_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline text-ink hover:text-gold-dark dark:text-cream dark:hover:text-gold-light"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <div className="hidden lg:flex items-center gap-5 text-sm">
          {LAYER_TOGGLES.map((t) => (
            <label key={t.key} className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={layers[t.key]}
                onChange={() => onToggle(t.key)}
              />
              <span className="relative w-9.5 h-5.5 shrink-0 rounded-full bg-ink/20 dark:bg-cream/25 transition-colors peer-checked:bg-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink dark:peer-focus-visible:outline-cream after:absolute after:top-0.75 after:left-0.75 after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-4 peer-checked:after:bg-cream" />
              {t.label}
            </label>
          ))}
        </div>
        <LinksMenu className="xl:hidden" />
      </div>
    </header>
  );
}