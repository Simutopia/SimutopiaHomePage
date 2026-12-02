const timeFormatters = new Map();

const getFormatter = (timeZone) => {
  let formatter = timeFormatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZoneName: "short",
    });
    timeFormatters.set(timeZone, formatter);
  }
  return formatter;
};

/** Format a timestamp for an office IANA time zone, e.g. "3:45:12 PM EST". */
export const formatOfficeTime = (timeZone, date = new Date()) =>
  getFormatter(timeZone).format(date);
