export async function translateToMarathi(text: string): Promise<string> {
  if (!text) return "";

  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=mr&dt=t&q=${encodeURIComponent(
    text
  )}`;

  const res = await fetch(url);
  const data = await res.json();

  return data?.[0]?.[0]?.[0] || "";
}

