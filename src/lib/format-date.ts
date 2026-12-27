const DEFAULT_TIME_ZONE = "UTC";

type FormatOptions = {
  includeTime?: boolean;
  locale?: string;
  timeZone?: string;
};

export function formatDate(input: string | Date, options: FormatOptions = {}): string {
  const { includeTime = false, locale = "en-US" } = options;
  const timeZone = options.timeZone ?? DEFAULT_TIME_ZONE;

  const date = input instanceof Date ? input : new Date(input);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${input}`);
  }

  const baseOptions: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(timeZone ? { timeZone } : {}),
  };

  if (!includeTime) {
    return new Intl.DateTimeFormat(locale, baseOptions).format(date);
  }

  return new Intl.DateTimeFormat(locale, {
    ...baseOptions,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}
