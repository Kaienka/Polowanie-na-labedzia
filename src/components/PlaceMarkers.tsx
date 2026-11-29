import { useState } from "react";
import L from "leaflet";
import { Marker, Popup } from "react-leaflet";
import { places } from "../data";
import type { Place } from "../types";

const SYMBOLS: Record<Place["type"], string> = {
  home: '<path d="M3 11l9-7 9 7M5 10v10h14V10" />',
  office: '<rect x="4" y="7" width="16" height="13" rx="1" /><path d="M9 7V4h6v3M4 12h16" />',
  important:
    '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />',
};

const base =
  "grid place-items-center w-[26px] h-[26px] rounded-full border-2 text-ink transition-colors";

const normal =
  "bg-gold-light border-ink shadow-[inset_0_0_0_2px_var(--color-gold-light),inset_0_0_0_3px_var(--color-ink),0_1px_3px_rgba(0,0,0,0.2)] hover:border-gold-dark hover:shadow-[inset_0_0_0_2px_var(--color-gold-light),inset_0_0_0_3px_var(--color-gold-dark),0_1px_3px_rgba(0,0,0,0.2)]";

const selected =
  "bg-gold border-ink shadow-[inset_0_0_0_2px_var(--color-gold),inset_0_0_0_3px_var(--color-ink),0_1px_3px_rgba(0,0,0,0.2)]";

function placeIcon(type: Place["type"], isSelected: boolean) {
  return L.divIcon({
    className: "",
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -13],
    html: `<span class="${base} ${isSelected ? selected : normal}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SYMBOLS[type]}</svg></span>`,
  });
}

const types = Object.keys(SYMBOLS) as Place["type"][];
const icons = Object.fromEntries(types.map((t) => [t, placeIcon(t, false)])) as Record<Place["type"], L.DivIcon>;
const selectedIcons = Object.fromEntries(types.map((t) => [t, placeIcon(t, true)])) as Record<Place["type"], L.DivIcon>;

export default function PlaceMarkers() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <>
      {places.map((p) => (
        <Marker
          key={p.id}
          position={p.coordinates}
          icon={selectedId === p.id ? selectedIcons[p.type] : icons[p.type]}
          title={p.name}
          riseOnHover
          riseOffset={500}
          eventHandlers={{
            popupopen: () => setSelectedId(p.id),
            popupclose: () => setSelectedId((current) => (current === p.id ? null : current)),
          }}
        >
          <Popup>
            <p className="m-0 mb-1.5 font-fraktur text-[22px] leading-none">{p.name}</p>
            <p className="m-0">{p.desc}</p>
          </Popup>
        </Marker>
      ))}
    </>
  );
}