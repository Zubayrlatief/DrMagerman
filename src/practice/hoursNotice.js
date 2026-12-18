/** Communication outage — set `enabled: false` once phone/email are restored. */
export const COMMUNICATION_OUTAGE = {
  enabled: false,
  walkInHours: '09:00 – 12:30 and 15:00 – 17:30'
}

/**
 * Temporary closure. The notice shows from now until `end` and hides itself
 * on the reopening day, so nothing needs switching off afterwards.
 * `start` = first full day closed, `end` = last day closed (YYYY-MM-DD).
 */
export const TEMPORARY_CLOSURE = {
  enabled: true,
  theme: 'festive', // Christmas styling; remove for a plain notice
  start: '2026-12-19',
  end: '2027-01-05',
  title: "Season's greetings!",
  // Shown before `start`
  upcomingText:
    "We close for the holidays on Friday, 18 December and reopen at 9am on Wednesday, 6 January 2027.",
  // Shown from `start` to `end`
  activeText:
    "We're closed for the holidays and reopen at 9am on Wednesday, 6 January 2027.",
  // Phone-width versions for the sticky top banner, so it stays short
  shortUpcomingText: 'We close on 18 December and reopen at 9am on Wednesday, 6 January.',
  shortActiveText: 'Closed until 9am on Wednesday, 6 January.'
}

/**
 * Telephone consultations while the practice is closed (Dr Magerman's patient
 * email of 17 Dec 2026). Shown with the closure notice and hidden with it on
 * the reopening day. The booking email is info@, which she has forwarded to
 * her own inbox for the break.
 */
export const HOLIDAY_PHONE_CONSULTS = {
  enabled: true,
  anchor: 'telephone-consultations',
  bookingEmail: 'info@drmagerman.co.za',
  fee: 'R450',
  reopens: '9am on Wednesday, 6 January 2027',
  // One sentence added to the closure notice, before the "How to book" link
  upcomingLine: 'Dr Magerman will offer virtual consultations over the holidays, by appointment.',
  activeLine: 'Dr Magerman is offering virtual consultations over the holidays, by appointment.',
  shortLine: 'Virtual consultations over the holidays, by appointment.'
}

function toLocalDayString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isTemporaryClosureActive(date = new Date()) {
  if (!TEMPORARY_CLOSURE.enabled) return false
  const day = toLocalDayString(date)
  return day >= TEMPORARY_CLOSURE.start && day <= TEMPORARY_CLOSURE.end
}

export function isTemporaryClosureUpcoming(date = new Date()) {
  if (!TEMPORARY_CLOSURE.enabled) return false
  return toLocalDayString(date) < TEMPORARY_CLOSURE.start
}

export function shouldShowTemporaryClosureNotice(date = new Date()) {
  if (!TEMPORARY_CLOSURE.enabled) return false
  return toLocalDayString(date) <= TEMPORARY_CLOSURE.end
}

export function shouldShowHolidayPhoneConsults(date = new Date()) {
  return HOLIDAY_PHONE_CONSULTS.enabled && shouldShowTemporaryClosureNotice(date)
}
