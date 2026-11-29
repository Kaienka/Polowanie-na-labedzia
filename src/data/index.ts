import type { Character, Place, Territories } from "../types";
import charactersJson from "./characters.json";
import placesJson from "./places.json";
import mapJson from "./map.geo.json";

export const characters = (charactersJson.characters as Character[])
  .slice()
  .sort((a, b) => a.order - b.order);

export const places = placesJson.places as Place[];

export const territories = mapJson as unknown as Territories;