import type { GeoJSON } from "geojson";
import type { MapPoint } from "@/types/place.types";
import type { ReadyMap } from "./createMap";

/** Wide enough to hold any point the server may have hidden behind this one. */
const AREA_METERS = 600;
const METERS_PER_DEGREE = 111_320;
const CORNERS = 64;

const AREA = "place-area";
const AREA_EDGE = "place-area-edge";

const primaryColor = () => {
  const token = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary")
    .trim();
  return `hsl(${token.split(/[\s,]+/).join(", ")})`;
};

function circleAround({ latitude, longitude }: MapPoint): GeoJSON {
  const height = AREA_METERS / METERS_PER_DEGREE;
  const width = height / Math.cos((latitude * Math.PI) / 180);
  const corners = Array.from({ length: CORNERS + 1 }, (_, index) => {
    const angle = (index / CORNERS) * 2 * Math.PI;
    return [
      longitude + width * Math.cos(angle),
      latitude + height * Math.sin(angle),
    ];
  });
  return {
    type: "Feature",
    properties: {},
    geometry: { type: "Polygon", coordinates: [corners] },
  };
}

/** A circle over the neighbourhood. Returns what takes it off the map. */
export function drawArea({ map }: ReadyMap, point: MapPoint) {
  const color = primaryColor();
  map.addSource(AREA, { type: "geojson", data: circleAround(point) });
  map.addLayer({
    id: AREA,
    type: "fill",
    source: AREA,
    paint: { "fill-color": color, "fill-opacity": 0.2 },
  });
  map.addLayer({
    id: AREA_EDGE,
    type: "line",
    source: AREA,
    paint: { "line-color": color, "line-width": 2 },
  });
  return () => {
    map.removeLayer(AREA_EDGE);
    map.removeLayer(AREA);
    map.removeSource(AREA);
  };
}

/** A pin on the point. With `onMove` it can be dragged. */
export function drawPin(
  { map, Marker }: ReadyMap,
  point: MapPoint,
  onMove?: (point: MapPoint) => void,
) {
  const pin = new Marker({ color: primaryColor(), draggable: !!onMove })
    .setLngLat([point.longitude, point.latitude])
    .addTo(map);
  pin.on("dragend", () => {
    const { lat, lng } = pin.getLngLat();
    onMove?.({ latitude: lat, longitude: lng });
  });
  return () => {
    pin.remove();
  };
}
