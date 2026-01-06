export async function transliterateToMarathi(
  text: string
): Promise<string> {
  if (!text) return "";

  const url = `https://inputtools.google.com/request?text=${encodeURIComponent(
    text
  )}&itc=mr-t-i0-und`;

  const res = await fetch(url);
  const data = await res.json();

  if (data[0] === "SUCCESS") {
    return data[1][0][1][0];
  }

  return "";
}
