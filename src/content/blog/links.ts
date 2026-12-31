// Turns the first mention of a subject into a link, so articles connect without hand editing.
const terms: [RegExp, string][] = [
  [/\bpre-rolls?\b/i, "/shop/pre-rolls"],
  [/\bcartridges?\b/i, "/shop/cartridges"],
  [/\bedibles\b/i, "/shop/edibles"],
  [/\bconcentrates\b/i, "/shop/concentrates"],
  [/\btopicals\b/i, "/shop/topicals"],
  [/\bflower\b/i, "/shop/flower"],
  [/\bvapes\b/i, "/shop/vapes"],
  [/\b(total THC|potency)\b/i, "/blog/reading-thc-and-cbd-percentages"],
  [/\baromas?\b/i, "/blog/what-are-terpenes"],
  [/\bprice per gram\b/i, "/blog/price-per-gram"],
  [/\bdriv(e|ing)\b/i, "/blog/cannabis-and-driving"],
  [/\bchildren and pets\b/i, "/blog/keeping-edibles-away-from-children"],
  [/\bdelivery\b/i, "/delivery"],
  [/\breturns? (page|policy)\b/i, "/returns"],
  [/\bdiscounts?\b/i, "/blog/how-our-discounts-work"],
  [/\b(or older|legal age)\b/i, "/age-policy"],
];

const link = /(\[[^\]]+\]\([^)]*\))/;

export function addLinks(body: string, self: string) {
  const blocks = body.split("\n\n");

  for (const [term, href] of terms) {
    // Skip a page linking to itself, or to somewhere it already links.
    if (href === self || body.includes(`](${href})`)) continue;
    for (let i = 0; i < blocks.length; i++) {
      if (blocks[i].startsWith("## ")) continue;
      // Odd pieces are existing links, which are left alone.
      const pieces = blocks[i].split(new RegExp(link, "g"));
      const at = pieces.findIndex((piece, n) => n % 2 === 0 && term.test(piece));
      if (at === -1) continue;
      pieces[at] = pieces[at].replace(term, (match) => `[${match}](${href})`);
      blocks[i] = pieces.join("");
      break;
    }
  }
  return blocks.join("\n\n");
}
