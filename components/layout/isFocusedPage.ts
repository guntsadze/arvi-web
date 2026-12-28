/** A person's page, the inside of one group, and the settings. */
const FOCUSED_PAGES = /^\/(profile|groups|settings)\/[^/]+/;

/** Pages that take the whole width, without the columns on the sides. */
export const isFocusedPage = (pathname: string) => FOCUSED_PAGES.test(pathname);

/** The market: its filter is in the side menu, and it has no right column. */
export const isMarketPage = (pathname: string) => pathname === "/marketplace";
