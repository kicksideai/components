// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Shapes the views read from the pim-inventory endpoints.
export interface Location { location_id: string; code: string; title: string; active: boolean; created_at?: string; updated_at?: string }
export interface Stock { product_id: string; location_id: string; on_hand: number; reserved: number; available: number; updated_at?: string }
export interface Reservation {
  reservation_id: string
  key: string
  product_id: string
  location_id: string
  qty: number
  state: string
  expires_at: string
  actor?: string
  created_at?: string
}
export interface StockResult { stock: Stock[]; held: Reservation[]; next?: { kind: 'stock' | 'held'; product_id?: string; location_id?: string; expires_at?: string; reservation_id?: string } }
export interface MovementResult { stock: Stock; replayed: boolean }
export interface ReservationResult { reservation: Reservation; stock: Stock; replayed: boolean }
export type Ref = { ref: [string, string] }
