// types/index.ts

export type TransactionStatus =
  | 'pending'
  | 'pin_requested'
  | 'subscribed'
  | 'failed'
  | 'processing'

export interface Transaction {
  id: string
  created_at: string
  msisdn: string
  clickid: string | null
  carrier: string
  ip: string | null
  user_agent: string | null
  txid: string | null
  pin_requested_at: string | null
  pin_verified_at: string | null
  status: TransactionStatus
  state_code: number | null
  converted: boolean
  converted_at: string | null
  payout: number
  postback_fired: boolean
  postback_fired_at: string | null
  s1: string | null
  s2: string | null
  s3: string | null
}

export interface CPPINRequestResponse {
  stateCode: number
  msg: string | null
  txid?: string
}

export interface CPVerifyResponse {
  stateCode: number
  msg: string | null
}

export interface DashboardStats {
  total_clicks: number
  pin_requests: number
  pin_verifies: number
  conversions: number
  revenue: number
}

export interface DashboardRow {
  id: string
  created_at: string
  msisdn: string
  clickid: string | null
  txid: string | null
  status: TransactionStatus
  converted: boolean
  postback_fired: boolean
  payout: number
}

export interface DashboardResponse {
  stats: DashboardStats
  rows: DashboardRow[]
  total: number
}
