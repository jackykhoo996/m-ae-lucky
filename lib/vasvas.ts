// lib/vasvas.ts
import type { CPPINRequestResponse, CPVerifyResponse } from '@/types'

export async function requestPIN(
  msisdn: string,
  clickid?: string
): Promise<CPPINRequestResponse> {
  const BASE     = process.env.CP_API_BASE!
  const OFFER_ID = process.env.CP_OFFER_ID!
  const AFF_ID   = process.env.CP_AFF_ID!
  const TOKEN    = process.env.CP_TOKEN!

  const url = new URL(`${BASE}/c/pin/${OFFER_ID}/${AFF_ID}`)
  url.searchParams.set('msisdn', msisdn)
  url.searchParams.set('token', TOKEN)
  if (clickid) url.searchParams.set('cid', clickid)

  const res = await fetch(url.toString(), { cache: 'no-store' })
  if (!res.ok) throw new Error(`CP API HTTP ${res.status}`)
  return res.json()
}

export async function verifyPIN(
  txid: string,
  pin: string
): Promise<CPVerifyResponse> {
  const BASE  = process.env.CP_API_BASE!
  const TOKEN = process.env.CP_TOKEN!

  const url = new URL(`${BASE}/c/pin/verify`)
  url.searchParams.set('txid', txid)
  url.searchParams.set('pin', pin)
  url.searchParams.set('token', TOKEN)

  const res = await fetch(url.toString(), { cache: 'no-store' })
  if (!res.ok) throw new Error(`CP API HTTP ${res.status}`)
  return res.json()
}

export async function checkStatus(txid: string): Promise<CPVerifyResponse> {
  const BASE  = process.env.CP_API_BASE!
  const TOKEN = process.env.CP_TOKEN!

  const url = new URL(`${BASE}/c/pin/check`)
  url.searchParams.set('txid', txid)
  url.searchParams.set('token', TOKEN)

  const res = await fetch(url.toString(), { cache: 'no-store' })
  if (!res.ok) throw new Error(`CP API HTTP ${res.status}`)
  return res.json()
}
