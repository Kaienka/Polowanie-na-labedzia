import { useState } from "react";
import Header from "./components/Header";
import MapView from "./components/MapView";
import MobileLayerChips from "./components/MobileLayerChips";
import BaseLayerPicker from "./components/BaseLayerPicker";
import DayLegend from "./components/DayLegend";
import InfoPanel from "./components/InfoPanel";
import { BASE_LAYERS } from "./map/config";
import type { LayerVisibility } from "./types";

export default function App() {
  const [layers, setLayers] = useState<LayerVisibility>({
    characters: true,
    route: true,
    places: false,
  });
  const [baseIndex, setBaseIndex] = useState(0);
  const baseLayer = BASE_LAYERS[baseIndex];

  const toggleLayer = (key: keyof LayerVisibility) =>
    setLayers((current) => ({ ...current, [key]: !current[key] }));

  return (
    <div className={`h-full flex flex-col font-typewriter text-ink ${baseLayer.dark ? "dark" : ""}`}>
      <Header layers={layers} onToggle={toggleLayer} />
      <main className="relative flex-1 min-h-0">
        <MapView layers={layers} baseLayer={baseLayer} />
        <MobileLayerChips layers={layers} onToggle={toggleLayer} />
        <BaseLayerPicker value={baseIndex} onChange={setBaseIndex} />
        {layers.characters && <DayLegend />}
        <InfoPanel />
      </main>
    </div>
  );
}