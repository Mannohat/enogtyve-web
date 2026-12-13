// Addresses written out on paper (the family page, the activity pages and the
// CC BY-SA credit): no "https://" and no ?ref= parameter, and links within
// the site get the domain in front.
export const printUrl = (url: string) =>
  url.startsWith("/") ? `enogtyve.org${url}` : url.replace(/^https?:\/\//, "").replace(/\?.*$/, "");
