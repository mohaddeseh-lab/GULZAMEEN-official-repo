// Names that only the Gulzameen team may use.
const RESERVED = ['admin', 'administrator', 'gulzameen', 'gulzameenteam', 'moderator']

export function isReservedName(name) {
  const n = String(name || '').toLowerCase().replace(/[^a-z0-9]/g, '')
  return RESERVED.includes(n) || n.startsWith('admin') || n.startsWith('gulzameen')
}