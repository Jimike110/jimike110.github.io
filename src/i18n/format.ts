/**
 * Locale-aware formatting for the résumé. Anything numeric or date-shaped is
 * formatted here rather than machine-translated: Russian month abbreviations
 * and plural forms are rules, not copy.
 */

const RU_MONTH = new Intl.DateTimeFormat("ru-RU", {
  month: "short",
  timeZone: "UTC",
});

function ruMonthLabel(year: number, month: number): string {
  // `Intl` gives "янв." — résumé convention drops the dot.
  return RU_MONTH.format(new Date(Date.UTC(year, month - 1, 1))).replace(
    /\.$/g,
    "",
  );
}

function parseIsoMonth(value?: string): { year: number; month: number } | null {
  if (!value) return null;
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return null;
  return { year, month };
}

/**
 * Russian period label for an experience entry:
 * `янв — окт 2026`, `мар 2024 — янв 2026`, `ноя 2026 — н.в.`
 */
export function formatPeriodRu(entry: {
  start?: string;
  end?: string;
  current?: boolean;
}): string {
  const start = parseIsoMonth(entry.start);
  if (!start) return "";
  const startMonth = ruMonthLabel(start.year, start.month);

  const end = parseIsoMonth(entry.end);
  if (entry.current || !end) return `${startMonth} ${start.year} — н.в.`;

  // Same year: the year belongs to the range as a whole (`янв — окт 2026`).
  if (end.year === start.year) {
    return `${startMonth} — ${ruMonthLabel(end.year, end.month)} ${end.year}`;
  }
  return `${startMonth} ${start.year} — ${ruMonthLabel(end.year, end.month)} ${end.year}`;
}

/**
 * Russian plural forms: `3+ года`, `5+ лет`, `1 год`.
 * `forms` is `[one, few, many]`.
 */
export function pluralRu(
  n: number,
  forms: [string, string, string],
): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14))
    return forms[1];
  return forms[2];
}
