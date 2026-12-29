/** 12400 as 12,400. A fixed language: the server and the browser must agree. */
export const formatNumber = (value: number) => value.toLocaleString("en-US");
