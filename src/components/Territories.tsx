import { useState } from "react";
import L from "leaflet";
import { Marker, Polygon, useMap, useMapEvents } from "react-leaflet";
import { territories } from "../data";
import { smoothPolygon } from "../map/geometry";

function labelIcon(name: string) {
  return L.divIcon({
    className: "",
    iconSize: [0, 0],
    html: `<span class="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-white/60 dark:bg-night/70 font-typewriter text-[11px] md:text-xs font-bold uppercase tracking-[0.14em] text-[#3B2A2A] dark:text-cream whitespace-nowrap">${name}</span>`,
  });
}

const shapes = territories.features.map((f) => ({
  name: f.properties.name,
  fill: f.properties.fill,
  positions: smoothPolygon(f.geometry.coordinates[0], 10),
  labelAt: f.properties.label_point,
  minZoom: Number(f.properties.minZoom),
  maxZoom: Number(f.properties.maxZoom),
  icon: labelIcon(f.properties.name),
}));

export default function Territories() {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({ zoomend: () => setZoom(map.getZoom()) });

  return (
    <>
      {shapes.map((s) => (
        <Polygon
          key={s.name}
          positions={s.positions}
          pathOptions={{
            color: s.fill,
            weight: 2,
            opacity: 0.8,
            fillColor: s.fill,
            fillOpacity: 0.5,
          }}
        />
      ))}
      {shapes
        .filter((s) => zoom >= s.minZoom && zoom <= s.maxZoom)
        .map((s) => (
          <Marker
            key={`${s.name}-label`}
            position={s.labelAt}
            icon={s.icon}
            interactive={false}
            zIndexOffset={-1000}
          />
        ))}
    </>
  );
}