export const clone = (v) => JSON.parse(JSON.stringify(v))

export const linesToArray = (text) =>
  String(text ?? '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

export const arrayToLines = (arr) => (Array.isArray(arr) ? arr.join('\n') : '')

export function pindah(list, indeks, arah) {
  const tujuan = indeks + arah
  if (tujuan < 0 || tujuan >= list.length) return
  const [item] = list.splice(indeks, 1)
  list.splice(tujuan, 0, item)
}

export function formatTanggal(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
