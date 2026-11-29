
export const ATTRIBUTION =
  '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://stamen.com/">Stamen Design</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export const BASE_LAYERS = [
  {
    name: "Domyślna - jasna",
    url: "https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}.jpg",
    maxZoom: 20,
    dark: false,
  },
  {
    name: "Ciemna",
    url: "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}.jpg",
    maxZoom: 20,
    dark: true,
  },
  {
    name: "Watercolor",
    url: "https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg",
    maxZoom: 19,
    dark: false,
  },
  {
    name: "Współczesne granice - ciemna",
    url: "https://tiles.stadiamaps.com/tiles/stamen_toner/{z}/{x}/{y}.jpg",
    maxZoom: 20,
    dark: true,
  },
  {
    name: "Współczesne granice - jasna",
    url: "https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}.jpg",
    maxZoom: 20,
    dark: false,
  },
];