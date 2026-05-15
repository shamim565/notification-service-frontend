import dayJs from 'dayjs'

/**
 * Formats a date string or Date object into a specified date format.
 *
 * @param {string | Date} date - The date to be formatted. It can be either a valid date string or a Date object.
 * @param {string} [format='MMM DD, YYYY, hh:mm A'] - The format to use for formatting the date.
 * @returns {string} The formatted date string.
 * @see {@link https://day.js.org/docs/en/display/format Format Function Documentation}
 */
export const formatDate = (
  date: string | Date = new Date(),
  format: string = 'MMM DD, YYYY, hh:mm A',
): string => dayJs(date).format(format)

export const formatCurrencyValue = (value: number) =>
  new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)

type ReplaceNullWithString<T> = {
  [K in keyof T]: T[K] extends null ? string : T[K] extends null | infer U ? U | string : T[K]
}

export const processNulls = <T extends Record<string, unknown>>(
  obj: T,
): ReplaceNullWithString<T> => {
  const processed = {...obj} as Record<string, unknown>

  ;(Object.keys(processed) as Array<keyof T>).forEach(key => {
    if (processed[key as string] === null) {
      processed[key as string] = ''
    }
  })

  return processed as ReplaceNullWithString<T>
}
