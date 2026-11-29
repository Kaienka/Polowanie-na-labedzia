import type { LayerVisibility } from "../types";

export const STORY_LINKS = [
  {
    label: "wattpad",
    href: "https://www.wattpad.com/story/197754386-aph-polowanie-na-%C5%82ab%C4%99dzia",
  },
  {
    label: "ao3",
    href: "https://archiveofourown.org/works/20355778/chapters/48268933",
  },
  {
    label: "ff.net",
    href: "https://www.fanfiction.net/s/13370205/1/Polowanie-na-%C5%82ab%C4%99dzia",
  },
  {
    label: "kaishouri.pl",
    href: "https://www.kaishouri.pl/read/polowanienalabedzia",
  },
];

export const LAYER_TOGGLES: { key: keyof LayerVisibility; label: string }[] = [
  { key: "characters", label: "Mieszkania postaci" },
  { key: "route", label: "Trasa Gilberta" },
  { key: "places", label: "Inne miejsca" },
];