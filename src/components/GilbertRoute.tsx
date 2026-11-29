import { Polyline } from "react-leaflet";
import { characters } from "../data";
import { smoothPath } from "../map/geometry";
import { routePathOptions } from "../map/styles";

const positions = smoothPath(characters.map((c) => c.coordinates));

export default function GilbertRoute() {
  return <Polyline positions={positions} pathOptions={routePathOptions} interactive={false} />;
}