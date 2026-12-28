import type { StyleSpecification } from "maplibre-gl";

const STYLES = "https://tiles.openfreemap.org/styles";

const GEORGIAN_NAME = ["coalesce", ["get", "name:ka"], ["get", "name"]];

/** The dark map comes almost black: streets and their names cannot be seen. */
const DARK_STREETS: Record<string, string> = {
  highway_path: "#262626",
  highway_minor: "#333333",
  highway_major_inner: "#404040",
  highway_major_subtle: "#404040",
  highway_motorway_inner: "#4d4d4d",
  highway_motorway_subtle: "#4d4d4d",
};
const DARK_TEXT = "#b3b3b3";

/** The free OpenStreetMap map for the site's theme, with Georgian names. */
export async function loadMapStyle(isDark: boolean) {
  const response = await fetch(`${STYLES}/${isDark ? "dark" : "positron"}`);
  if (!response.ok) throw new Error(`Map style: ${response.status}`);
  const style = (await response.json()) as StyleSpecification;

  for (const layer of style.layers) {
    if (layer.type === "symbol") {
      const text = JSON.stringify(layer.layout?.["text-field"] ?? "");
      if (text.includes("name"))
        layer.layout = {
          ...layer.layout,
          "text-field": GEORGIAN_NAME as never,
          // The map's font has no Georgian capitals: such names vanish.
          "text-transform": "none",
          "text-size": 13,
        };
      if (isDark)
        layer.paint = {
          ...layer.paint,
          "text-color": DARK_TEXT,
          "text-halo-color": "#000000",
        };
    }
    if (isDark && layer.type === "line" && layer.id in DARK_STREETS)
      layer.paint = { ...layer.paint, "line-color": DARK_STREETS[layer.id] };
  }
  return style;
}
