-- supabase/schema.sql
-- Run this in Supabase Dashboard → SQL Editor → New Query

create table if not exists transactions (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),

  -- Traffic
  msisdn              text not null,
  clickid             text,
  carrier             text not null default 'Etisalat',
  ip                  text,
  user_agent          text,

  -- CP API state
  txid                text unique,
  pin_requested_at    timestamptz,
  pin_verified_at     timestamptz,

  -- Subscription status
  -- pending | pin_requested | subscribed | failed | processing
  status              text not null default 'pending',
  state_code          int,

  -- Conversion tracking
  converted           boolean not null default false,
  converted_at        timestamptz,
  payout              numeric(10,4) not null default 3.5,
  postback_fired      boolean not null default false,
  postback_fired_at   timestamptz,

  -- Passthrough params
  s1 text,
  s2 text,
  s3 text
);

create index if not exists transactions_created_at_idx on transactions(created_at desc);
create index if not exists transactions_clickid_idx    on transactions(clickid);
create index if not exists transactions_status_idx     on transactions(status);
create index if not exists transactions_converted_idx  on transactions(converted);
create index if not exists transactions_txid_idx       on transactions(txid);
