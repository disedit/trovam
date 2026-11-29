/* Pure helpers, used by both the app and the sitemap endpoint */

export const LOCALES = ['ca', 'es', 'en']
export const DEFAULT_LOCALE = 'ca'

/**
 * Posts are only available in the languages their title is translated to.
 * Other pages are available in every language.
 */
export const getAvailableLocales = (content) => {
  if (content?.component !== 'Post') return LOCALES

  return LOCALES.filter(locale =>
    locale === DEFAULT_LOCALE || !!content[`title_${locale}`]?.trim()
  )
}

/** Schedules without any content, only used as data in other pages */
export const isEmptyPage = (content) =>
  content?.component === 'ProSchedule' && !content.schedule?.length && !content.header?.length

/** Plain text of a Storyblok rich text document */
export const richTextToText = (node) => {
  if (!node) return ''
  if (node.type === 'text') return node.text || ''
  if (node.type === 'hard_break') return ' '

  const isTextBlock = ['paragraph', 'heading'].includes(node.type)
  return (node.content || []).map(richTextToText).join(isTextBlock ? '' : ' ')
}

/** Collapses whitespace and cuts the text at a word boundary */
export const excerpt = (text, length = 155) => {
  const clean = (text || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= length) return clean

  return `${clean.slice(0, length).replace(/\s+\S*$/, '').replace(/[\s,.;:]+$/, '')}…`
}

/** Crops Storyblok pictures to the size that social networks expect */
export const shareImage = (filename) => {
  const canResize = /^https:\/\/a\.storyblok\.com\/.+\.(jpe?g|png|webp|avif)$/i.test(filename || '')
  return canResize ? `${filename}/m/1200x630/smart` : filename
}

/**
 * Storyblok stores the dates as the local time shown in the site, e.g.
 * "2026-11-12 14:30". Adds the UTC offset that Madrid had at that time.
 */
export const madridDateTime = (dateTime) => {
  const [, date, time] = dateTime?.trim().match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})/) || []
  if (!date) return undefined

  const offset = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Madrid', timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${date}T${time}:00Z`))
    .find(part => part.type === 'timeZoneName')
    .value.replace('GMT', '')

  return `${date}T${time}:00${offset || '+00:00'}`
}

/**
 * Start of a concert. Those after midnight are stored at e.g. 23:59 so they are
 * listed last in their day, with the real time ("00:15", "24:00") in
 * time_override. Without a valid override time, only the date is known.
 */
export const concertStart = ({ concert_date: stored, time_override: override }) => {
  if (!stored || !override?.trim()) return madridDateTime(stored)

  const [storedDate, storedTime = ''] = stored.trim().split(' ')
  const [, hours, minutes] = override.trim().match(/^(\d{1,2}):(\d{2})$/) || []
  if (!hours || Number(hours) > 24 || Number(minutes) > 59) return storedDate

  const hour = Number(hours) % 24
  const date = new Date(`${storedDate}T00:00:00Z`)
  if (hour < 6 && parseInt(storedTime) >= 12) date.setUTCDate(date.getUTCDate() + 1)

  return madridDateTime(`${date.toISOString().slice(0, 10)} ${String(hour).padStart(2, '0')}:${minutes}`)
}

const MONTHS = [
  'gener', 'febrer', 'març', 'abril', 'maig', 'juny',
  'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'
]

/**
 * Parses the Catalan dates shown in the home page, e.g. "12 al 14 de novembre
 * 2026". Returns null for any other format, rather than guessing.
 */
export const parseFestivalDates = (text) => {
  const [, start, end, monthName, year] = text?.trim().toLowerCase()
    .match(/^(?:del )?(\d{1,2}) al (\d{1,2}) (?:de |d['’])(\p{L}+) (?:de |del )?(\d{4})$/u) || []
  const month = MONTHS.indexOf(monthName) + 1
  if (!month || Number(start) > Number(end) || Number(end) > 31) return null

  const toDate = day => [year, month, day].map(n => String(n).padStart(2, '0')).join('-')
  return { year, startDate: toDate(start), endDate: toDate(end) }
}
