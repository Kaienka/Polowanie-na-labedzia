import { useState } from "react";
import L from "leaflet";
import { Marker, Popup } from "react-leaflet";
import { characters } from "../data";
import { dayColor } from "../map/days";

const base =
  "grid place-items-center w-[30px] h-[30px] rounded-full border-2 border-cream bg-[var(--day)] text-cream font-typewriter text-xs font-bold transition-shadow";

const normal =
  "shadow-[inset_0_0_0_2px_var(--day),inset_0_0_0_3px_var(--color-cream),0_1px_3px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_0_0_2px_var(--day),inset_0_0_0_3px_var(--color-cream),0_1px_3px_rgba(0,0,0,0.3),0_0_0_3px_rgba(245,158,11,0.4)]";

const selected =
  "shadow-[inset_0_0_0_2px_var(--day),inset_0_0_0_3px_var(--color-cream),0_1px_3px_rgba(0,0,0,0.3),0_0_0_4px_rgba(245,158,11,0.6)]";

function stampIcon(n: number, color: string, isSelected: boolean) {
  return L.divIcon({
    className: "",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15],
    html: `<span class="${base} ${isSelected ? selected : normal}" style="--day: ${color}">${n}</span>`,
  });
}

const icons = characters.map((c, i) => stampIcon(i + 1, dayColor(c.day), false));
const selectedIcons = characters.map((c, i) => stampIcon(i + 1, dayColor(c.day), true));

export default function CharacterMarkers() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <>
      {characters.map((c, i) => (
        <Marker
          key={c.id}
          position={c.coordinates}
          icon={selectedId === c.id ? selectedIcons[i] : icons[i]}
          title={c.pl}
          riseOnHover
          riseOffset={500}
          zIndexOffset={100}
          eventHandlers={{
            popupopen: () => setSelectedId(c.id),
            popupclose: () => setSelectedId((current) => (current === c.id ? null : current)),
          }}
        >
          <Popup>
            <p className="m-0 mb-2 pb-1.5 border-b border-dashed border-ink/35 dark:border-cream/30 text-[10px] font-bold tracking-[0.16em] uppercase text-gold-dark dark:text-gold-light">
              Wizytacja nr {i + 1} · {c.day}
            </p>
            <p className="m-0 mb-1.5 font-fraktur text-2xl leading-none">{c.pl}</p>
            <p className="m-0">
              <b>Mieszka w:</b> {c.location}
            </p>
            {c.occupation && (
              <p className="m-0">
                <b>Zawód:</b> {c.occupation}
              </p>
            )}
            <p className="m-0">
              <b>Wizytacja:</b> {c.day}
            </p>
          </Popup>
        </Marker>
      ))}
    </>
  );
}