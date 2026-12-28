/** People write their site with or without https://, and it must never be a `javascript:` link. */
export function websiteLink(website: string) {
  const name = website.trim().replace(/^https?:\/\//i, "");
  const scheme = /^http:\/\//i.test(website.trim()) ? "http" : "https";
  return { href: `${scheme}://${name}`, name: name.replace(/\/$/, "") };
}
