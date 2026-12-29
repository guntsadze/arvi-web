import type { MapPoint } from "@/types/place.types";
import { loadMapStyle } from "./mapStyle";

const TBILISI: MapPoint = { latitude: 41.7151, longitude: 44.8071 };
const CITY_ZOOM = 10.5;

const GEORGIAN = {
  "AttributionControl.ToggleAttribution": "რუკის ავტორები",
  "NavigationControl.ZoomIn": "გადიდება",
  "NavigationControl.ZoomOut": "დაპატარავება",
  "Map.Title": "რუკა",
  "Marker.Title": "არჩეული ადგილი",
  "CooperativeGesturesHandler.WindowsHelpText": "Ctrl + სქროლი",
  "CooperativeGesturesHandler.MacHelpText": "⌘ + სქროლი",
  "CooperativeGesturesHandler.MobileHelpText": "გამოიყენე ორი თითი",
};

interface MapOptions {
  isDark: boolean;
  /** Lets the page scroll past the map: moving it takes Ctrl or two fingers. */
  isInPage: boolean;
}

/** An empty map, ready to be drawn on. The library loads only when needed. */
export async function createMap(container: HTMLElement, options: MapOptions) {
  const [library, style] = await Promise.all([
    import("maplibre-gl"),
    loadMapStyle(options.isDark),
  ]);
  library.setWorkerUrl(
    new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href,
  );

  const map = new library.Map({
    container,
    style,
    center: [TBILISI.longitude, TBILISI.latitude],
    zoom: CITY_ZOOM,
    locale: GEORGIAN,
    cooperativeGestures: options.isInPage,
    attributionControl: { compact: true },
    dragRotate: false,
    pitchWithRotate: false,
  });
  map.touchZoomRotate.disableRotation();
  // A form may keep its buttons on the top right corner of the map.
  map.addControl(
    new library.NavigationControl({ showCompass: false }),
    options.isInPage ? "top-right" : "bottom-left",
  );
  await map.once("style.load");
  return { map, Marker: library.Marker };
}

export type ReadyMap = Awaited<ReturnType<typeof createMap>>;
