import { z } from "zod";

/**
 * Zod schemas for XSD simple types that are restricted by a pattern.
 * XSD patterns always match the whole value, so every regular expression here is anchored.
 */

const TEMPLATE = String.raw`\{\{.+\}\}`;

function parameterPattern(alternatives: string): RegExp {
  return new RegExp(`^(${TEMPLATE}|${alternatives})$`);
}

/** xs:hexBinary: pairs of hex digits, without a "0x" prefix. */
export const hexBinarySchema = z
  .string()
  .regex(/^([0-9A-Fa-f]{2})*$/, "Must be hex digit pairs without 0x prefix (e.g. 00FF)");

/** sgr:unsignedIntParameter: `\{\{.+\}\}|\d+` */
export const unsignedIntParameterSchema = (label: string) =>
  z
    .string({ message: `${label} is required` })
    .min(1, `${label} cannot be empty`)
    .regex(parameterPattern(String.raw`\d+`), `${label} must be a non-negative integer or a variable (e.g. {{name}})`);

/** sgr:BaudRateParameter */
export const baudRateParameterSchema = z
  .string({ message: "Baud rate is required" })
  .regex(
    parameterPattern("300|600|1200|2400|4800|5600|9600|14400|19200|38400|57600|115200|128000|230400|256000"),
    "Must be a supported baud rate or a variable (e.g. {{baudrate}})"
  );

/** sgr:ByteLengthParameter */
export const byteLengthParameterSchema = z
  .string({ message: "Byte length is required" })
  .regex(parameterPattern("7|8"), "Must be 7, 8 or a variable (e.g. {{databits}})");

/**
 * sgr:ParityParameter: `(\{\{.+\}\})|(^\d+$)|EVEN|ODD|NONE`. In XSD regular expressions `^` and `$` are
 * ordinary characters, but validators disagree on this; the evident intent (a number) is accepted.
 */
export const parityParameterSchema = z
  .string({ message: "Parity is required" })
  .regex(
    parameterPattern(String.raw`\d+|EVEN|ODD|NONE`),
    "Must be EVEN, ODD, NONE, a number or a variable (e.g. {{parity}})"
  );

/** sgr:StopBitLengthParameter */
export const stopBitLengthParameterSchema = z
  .string({ message: "Stop bit length is required" })
  .regex(parameterPattern(String.raw`0|1|1\.5|2`), "Must be 0, 1, 1.5, 2 or a variable (e.g. {{stopbits}})");

/**
 * xs:date: `[-]YYYY-MM-DD` with an optional time zone (`Z` or `±hh:mm`), and a day that exists in that month.
 */
export const xsdDateSchema = z.string().refine(isValidXsdDate, "Must be a valid date (YYYY-MM-DD)");

function isValidXsdDate(value: string): boolean {
  const match = /^(-?\d{4,})-(\d{2})-(\d{2})(Z|[+-](\d{2}):(\d{2}))?$/.exec(value);
  if (!match) return false;
  const [, yearText, monthText, dayText, zone, zoneHours, zoneMinutes] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  if (month < 1 || month > 12 || day < 1) return false;
  if (zone && zone !== "Z" && (Number(zoneHours) > 14 || Number(zoneMinutes) > 59)) return false;
  const daysInMonth = new Date(Date.UTC(2000, month, 0)).getUTCDate(); // leap year: February has 29 days
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  return day <= (month === 2 && !isLeapYear ? 28 : daysInMonth);
}
