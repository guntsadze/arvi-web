/** Inputs hold text. These turn saved values into it and back. */
export const toText = (value?: string | number | null) => String(value ?? "");

// null, not undefined: the API skips what is missing, so an emptied field
// would keep its old value.
export const textOrNull = (text: string) => text.trim() || null;
export const numberOrNull = (text: string) => (text ? Number(text) : null);
