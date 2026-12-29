/** An `aria-label` for a button that shows a count: "მოწონება, 3". */
export const labelWithCount = (name: string, count = 0) =>
  count > 0 ? `${name}, ${count}` : name;
