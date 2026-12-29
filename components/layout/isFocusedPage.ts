/** The map of cars, the people, one's own garage, a person's page, the inside of one group, the settings. */
const FOCUSED_PAGES =
  /^\/((cars|garage|user)$|(profile|groups|settings)\/[^/]+)/;

/** Pages that take the whole width, without the columns on the sides. */
export const isFocusedPage = (pathname: string) => FOCUSED_PAGES.test(pathname);

/** The market: its filter is in the side menu, and it has no right column. */
export const isMarketPage = (pathname: string) => pathname === "/marketplace";

/** Pages with a garage. Its floor already answers the mouse. */
export const hasTiledFloor = (pathname: string) =>
  /^\/((garage|user)$|profile\/)/.test(pathname);
