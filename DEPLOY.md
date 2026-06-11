# Deployment Guide

## Prerequisites

- Supabase project created at https://supabase.com
- Vercel account at https://vercel.com
- GitHub account

## 1. Supabase Setup

1. Create new project at https://supabase.com → New Project
2. Go to SQL Editor → New Query
3. Paste contents of `supabase/schema.sql` and Run
4. Go to Project Settings → API, copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

## 2. GitHub Setup

```bash
gh repo create mvas-shemaroo-uae --private --source=. --push
```

Or manually:
1. Create new private repo at github.com named `mvas-shemaroo-uae`
2. Push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/mvas-shemaroo-uae.git
git push -u origin main
```

## 3. Vercel Deployment

1. Go to https://vercel.com → Add New Project → Import from GitHub
2. Select `mvas-shemaroo-uae`
3. Framework: Next.js (auto-detected)
4. Add Environment Variables (all from `.env.local`):

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | From Supabase dashboard |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | From Supabase dashboard |
| `SUPABASE_SERVICE_ROLE_KEY` | From Supabase dashboard |
| `CP_API_BASE` | `https://m.bolo2vas94.click` |
| `CP_OFFER_ID` | `308170` |
| `CP_AFF_ID` | `4033` |
| `CP_TOKEN` | (from your .env.local) |
| `VOLUUM_POSTBACK_URL` | `http://citcycle-sative.com/postback?cid=[click_id]&payout=[payout]` |
| `VOLUUM_PAYOUT` | `3.5` |
| `NEXT_PUBLIC_APP_URL` | Your Vercel domain (set after first deploy) |

5. Click Deploy

## 4. Post-Deployment

1. Copy your Vercel domain (e.g. `mvas-shemaroo-uae.vercel.app`)
2. Update `NEXT_PUBLIC_APP_URL` in Vercel Environment Variables
3. Redeploy

## 5. Share Callback URL with AM

Send this URL to your Account Manager:
```
https://YOUR-DOMAIN.vercel.app/api/callback
```

This is required for the CP to send subscription confirmations.

## 6. Traffic URL Format

Send traffic to:
```
https://YOUR-DOMAIN.vercel.app/?cid={CLICK_ID}
```

Where `{CLICK_ID}` is the Voluum click ID token.

## 7. Smoke Test

```bash
curl https://YOUR-DOMAIN.vercel.app/api/pin/request \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"msisdn":"0501234567","clickid":"smoke_test_001"}'
```

Expected: row inserted in Supabase transactions table.

## 8. Dashboard

Visit: `https://YOUR-DOMAIN.vercel.app/dashboard`
