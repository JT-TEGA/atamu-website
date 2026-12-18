/** Meta description of 120 to 160 characters (PRD AC17.1), cut at a word. */
export function metaDescription(...parts: (string | undefined | null)[]) {
  const filler =
    "News from the Atamu Social Club of Nigeria, an Urhobo socio-cultural club founded in Lagos in 1991.";
  let s = parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  if (s.length < 120) s = `${s} ${filler}`;
  if (s.length <= 160) return s;
  const cut = s.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
