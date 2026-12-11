export const rupiah = (n: number) =>
  'Rp' + n.toLocaleString('id-ID', { maximumFractionDigits: 0 })

export const kg = (n: number) => n.toLocaleString('id-ID') + ' kg'

export const temp = (n: number) =>
  n.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' °C'

export const todayLabel = () =>
  new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })