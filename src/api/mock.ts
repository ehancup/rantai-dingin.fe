import type { Approval, Batch, Room } from './types'

export const rooms: Room[] = [
  { id: 'r1', name: 'Ruang 1', targetMax: 4, currentTemp: 2.1, status: 'normal' },
  { id: 'r2', name: 'Ruang 2', targetMax: 4, currentTemp: 6.0, status: 'critical' },
  { id: 'r3', name: 'Ruang 3', targetMax: 4, currentTemp: 3.4, status: 'normal' },
]

export const batches: Batch[] = [
  { id: 'B-0412', species: 'Tongkol', weightKg: 150, roomId: 'r2', shelfLifeHours: 18, confidence: 'sedang', status: 'at_risk', qualityScore: 4 },
  { id: 'B-0415', species: 'Kembung', weightKg: 90, roomId: 'r1', shelfLifeHours: 21, confidence: 'tinggi', status: 'stored', qualityScore: 4 },
  { id: 'B-0411', species: 'Cakalang', weightKg: 180, roomId: 'r3', shelfLifeHours: 32, confidence: 'tinggi', status: 'stored', qualityScore: 5 },
  { id: 'B-0409', species: 'Tongkol', weightKg: 220, roomId: 'r1', shelfLifeHours: 44, confidence: 'tinggi', status: 'stored', qualityScore: 5 },
  { id: 'B-0416', species: 'Kembung', weightKg: 120, roomId: 'r3', shelfLifeHours: 56, confidence: 'tinggi', status: 'stored', qualityScore: 4 },
]

export const approvals: Approval[] = [
  {
    id: 'AP-001',
    toolName: 'kirim_penawaran',
    title: 'Penawaran tongkol',
    batchId: 'B-0412',
    buyer: 'CV Laut Jaya',
    pricePerKg: 19000,
    normalPricePerKg: 24000,
    reason: 'Suhu Ruang 2 sempat 6 °C selama 4 jam. Sisa umur simpan diperkirakan 18 jam (keyakinan sedang).',
    impactRp: 2_850_000,
    alternatives: ['Tawarkan ke pabrik pengolahan Rp15.000/kg (belum ada respons)'],
    status: 'pending',
  },
]

export const demoUsers = {
  manager: { name: 'Pak Darto', role: 'manager' as const },
  staff: { name: 'Mas Rudi', role: 'staff' as const },
}