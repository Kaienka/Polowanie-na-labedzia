import type { LayerVisibility } from "../types";
import { LAYER_TOGGLES } from "../data/ui";

type Props = {
  layers: LayerVisibility;
  onToggle: (key: keyof LayerVisibility) => void;
};

export default function MobileLayerChips({ layers, onToggle }: Props) {
  return (
    <div className="lg:hidden absolute top-3 inset-x-0 z-1000 flex gap-2 px-4 overflow-x-auto text-[13px] font-bold">
      {LAYER_TOGGLES.map((t) => (
        <label
          key={t.key}
          className="shrink-0 flex items-center h-9 px-3.5 rounded-full cursor-pointer select-none bg-cream text-ink shadow-[0_1px_3px_rgba(30,58,95,0.2)] transition-colors has-checked:bg-gold dark:bg-night dark:text-cream dark:has-checked:bg-gold dark:has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-ink dark:has-focus-visible:outline-cream"
        >
          <input
            type="checkbox"
            className="sr-only"
            checked={layers[t.key]}
            onChange={() => onToggle(t.key)}
          />
          {t.label}
        </label>
      ))}
    </div>
  );
}