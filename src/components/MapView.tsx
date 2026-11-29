import L from "leaflet";
import { MapContainer, TileLayer } from "react-leaflet";
import { ATTRIBUTION } from "../map/config";
import { characters } from "../data";
import type { LayerVisibility } from "../types";
import Territories from "./Territories";
import GilbertRoute from "./GilbertRoute";
import CharacterMarkers from "./CharacterMarkers";
import PlaceMarkers from "./PlaceMarkers";

type Props = {
  layers: LayerVisibility;
  baseLayer: { url: string; maxZoom: number };
};

const startBounds = L.latLngBounds(characters.map((c) => c.coordinates));

function startPadding() {
  const desktop = window.matchMedia("(min-width: 1024px)").matches;
  return desktop
    ? { paddingTopLeft: L.point(80, 40), paddingBottomRight: L.point(500, 80) }
    : { paddingTopLeft: L.point(20, 110), paddingBottomRight: L.point(20, 100) };
}

export default function MapView({ layers, baseLayer }: Props) {
  return (
    <MapContainer
      bounds={startBounds}
      boundsOptions={startPadding()}
      className="h-full w-full bg-water"
    >
      <TileLayer
        key={baseLayer.url}
        url={baseLayer.url}
        maxZoom={baseLayer.maxZoom}
        attribution={ATTRIBUTION}
      />
      <Territories />
      {layers.route && <GilbertRoute />}
      {layers.places && <PlaceMarkers />}
      {layers.characters && <CharacterMarkers />}
    </MapContainer>
  );
}