type FormatOptions = {
  includeTime?: boolean;
  locale?: string;
  timeZone?: string;
};

export function formatDate(input: string | Date, options: FormatOptions = {}): string {
  const { includeTime = false, locale = "en-US", timeZone = "UTC" } = options;
  const date = input instanceof Date ? input : new Date(input);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${input}`);
  }

  if (!includeTime) {
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone,
    }).format(date);
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  }).format(date);
}
