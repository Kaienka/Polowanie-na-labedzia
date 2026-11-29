import { useEffect, useRef, useState } from "react";
import { BASE_LAYERS } from "../map/config";
import { LayersIcon } from "./icons";

type Props = {
  value: number;
  onChange: (index: number) => void;
};

export default function BaseLayerPicker({ value, onChange }: Props) {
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
    <div
      ref={ref}
      className="absolute z-1000 right-4 top-14 lg:right-auto lg:top-auto lg:left-5 lg:bottom-5"
    >
      <button
        type="button"
        aria-label="Podkład mapy"
        aria-expanded={open}
        title="Podkład mapy"
        onClick={() => setOpen((o) => !o)}
        className="grid place-items-center w-11 h-11 rounded-full bg-cream text-ink shadow-[0_1px_3px_rgba(30,58,95,0.2)] transition-colors hover:bg-paper dark:bg-night dark:text-cream dark:hover:bg-ink"
      >
        <LayersIcon />
      </button>

      {open && (
        <fieldset className="absolute w-60 m-0 p-4 flex flex-col gap-2 rounded-xl border-0 bg-cream text-ink dark:bg-night dark:text-cream shadow-[0_1px_4px_rgba(30,58,95,0.2)] text-[13px] right-0 top-full mt-2 lg:right-auto lg:top-auto lg:left-0 lg:bottom-full lg:mt-0 lg:mb-2">
          <legend className="float-left w-full mb-1 p-0 text-[11px] font-bold tracking-[0.14em] uppercase text-gold-dark dark:text-gold-light">
            Podkład mapy
          </legend>
          {BASE_LAYERS.map((layer, i) => (
            <label key={layer.url} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="base-layer"
                checked={value === i}
                onChange={() => {
                  onChange(i);
                  setOpen(false);
                }}
                className="m-0 accent-gold"
              />
              {layer.name}
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}