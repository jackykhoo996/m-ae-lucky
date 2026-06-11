// lib/msisdn.ts

/**
 * Normalises an MSISDN to the international E.164 format without the leading +.
 * Supported input formats for UAE numbers:
 *   - 0501234567   (local 10-digit with leading 0)
 *   - 501234567    (bare 9-digit, starting with 5)
 *   - 971501234567 (already fully qualified, 12-digit)
 *   - +971501234567 (with leading +)
 *   - Any of the above with spaces, dashes, parentheses, or dots stripped first.
 *
 * Returns null for any input that does not match a recognised pattern.
 */
export function normalizeMSISDN(input: string): string | null {
  // Strip whitespace, dashes, parentheses, and dots
  const cleaned = input.replace(/[\s\-\(\)\.]/g, '')
  // Remove optional leading +
  const stripped = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned

  // Already fully-qualified: 971 followed by 9 more digits = 12 digits total
  if (stripped.startsWith('971') && /^\d{12}$/.test(stripped)) return stripped

  // Local format: leading 0 + 9 digits = 10 digits total
  if (stripped.startsWith('0') && /^\d{10}$/.test(stripped)) return '971' + stripped.slice(1)

  // Bare subscriber number: starts with 5, 9 digits total
  if (stripped.startsWith('5') && /^\d{9}$/.test(stripped)) return '971' + stripped

  return null
}

/**
 * Returns true when the given MSISDN is a valid UAE mobile number in
 * fully-qualified format (971 5x xxxxxxxx — 12 digits).
 * UAE mobile numbers always begin with 9715 (Etisalat/du prefixes: 050, 052,
 * 054, 055, 056, 058 etc. all normalise to 9715x…).
 */
export function isValidUAEMSISDN(msisdn: string): boolean {
  return /^9715\d{8}$/.test(msisdn)
}

/**
 * Extracts an MSISDN injected by a carrier or gateway from the request headers.
 * Checks a prioritised list of well-known header names and returns the first
 * non-empty value found, or null if none is present.
 */
export function extractMSISDNFromHeaders(headers: Headers): string | null {
  const names = [
    'x-msisdn',
    'x-up-calling-line-id',
    'x-forwarded-msisdn',
    'msisdn',
  ]
  for (const name of names) {
    const val = headers.get(name)
    if (val?.trim()) return val.trim()
  }
  return null
}
