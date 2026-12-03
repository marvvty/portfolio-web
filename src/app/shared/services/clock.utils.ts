export interface ClockParts {
  hours: string;
  minutes: string;
}

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatterFor(timeZone: string): Intl.DateTimeFormat {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hourCycle: 'h23',
      hour: '2-digit',
      minute: '2-digit',
    });
    formatters.set(timeZone, formatter);
  }
  return formatter;
}

export function clockParts(date: Date, timeZone: string): ClockParts {
  const parts = formatterFor(timeZone).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes): string =>
    (parts.find((part) => part.type === type)?.value ?? '0').padStart(2, '0');

  return { hours: read('hour'), minutes: read('minute') };
}

export function msToNextMinute(date: Date): number {
  return 60000 - (date.getSeconds() * 1000 + date.getMilliseconds());
}
