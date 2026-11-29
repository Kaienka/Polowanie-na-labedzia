import type { FeatureCollection, Polygon } from "geojson";

export type LatLng = [number, number];

export type Character = {
  id: number;
  location: string;
  pl: string;
  en: string;
  occupation: string;
  coordinates: LatLng;
  day: string;
  order: number;
};

export type Place = {
  id: number;
  type: "home" | "office" | "important";
  name: string;
  coordinates: LatLng;
  city: string;
  desc: string;
};

export type TerritoryProps = {
  name: string;
  fill: string;
  capital: string;
  desc: string;
  label_point: LatLng;
  minZoom: number;
  maxZoom: number | string;
};

export type LayerVisibility = {
  characters: boolean;
  route: boolean;
  places: boolean;
};

export type Territories = FeatureCollection<Polygon, TerritoryProps>;