
//! JANGAN DIHAPUS !!!!
export interface ApiSingleResponse<T> {
    data: T
}

export interface PageInformation {
    page: number
    pageSize: number
    totalPage: number
    totalData: number
}

export interface ApiListResponse<T> {
    data: T[]
    pageInformation: PageInformation
}
// !!!!!!!!!!

export type RoomStatus = 'normal' | 'warning' | 'critical'

export interface Room {
  id: string
  name: string
  targetMax: number
  currentTemp: number
  status: RoomStatus
}

export type BatchStatus = 'stored' | 'at_risk' | 'offered' | 'discounted' | 'sold' | 'discarded'

export interface Batch {
  id: string
  species: 'Tongkol' | 'Kembung' | 'Cakalang'
  weightKg: number
  roomId: string
  shelfLifeHours: number
  confidence: 'tinggi' | 'sedang' | 'rendah'
  status: BatchStatus
  qualityScore: number
}

export interface Approval {
  id: string
  toolName: 'kirim_penawaran' | 'terima_tawaran' | 'jual_diskon' | 'buang_stok'
  title: string
  batchId: string
  buyer: string
  pricePerKg: number
  normalPricePerKg: number
  reason: string
  impactRp: number
  alternatives: string[]
  status: 'pending' | 'approved' | 'edited' | 'rejected'
}