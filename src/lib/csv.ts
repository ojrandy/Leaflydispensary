/** Reads CSV text (RFC 4180: quoted fields, doubled quotes, CRLF or LF). Throws on an open quote. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const input = text.replace(/^\uFEFF/, "");

  const endRow = () => {
    row.push(cell);
    // Spreadsheets often leave empty lines, or lines of bare commas.
    if (row.some((value) => value.trim() !== "")) rows.push(row);
    row = [];
    cell = "";
  };

  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quoted) {
      if (char !== '"') cell += char;
      else if (input[i + 1] === '"') cell += input[++i];
      else quoted = false;
    } else if (char === '"' && cell === "") {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && input[i + 1] === "\n") i++;
      endRow();
    } else {
      cell += char;
    }
  }
  if (quoted) throw new Error("The file has a quote that is never closed.");
  if (cell !== "" || row.length > 0) endRow();
  return rows;
}

// Spreadsheets run a cell that starts with these as a formula.
const formula = /^[=+\-@\t\r]/;

export function toCsv(rows: string[][]) {
  return rows
    .map((row) =>
      row
        .map((value) => {
          const safe = formula.test(value) ? `'${value}` : value;
          return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
        })
        .join(","),
    )
    .join("\r\n");
}

/** Removes the guard that toCsv adds, so an exported file imports unchanged. */
export const unguard = (value: string) =>
  value.startsWith("'") && formula.test(value.slice(1)) ? value.slice(1) : value;
