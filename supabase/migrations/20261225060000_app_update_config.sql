-- Best Muslim — remote in-app update policy (platform-aware).
-- Apply this in the Supabase SQL editor or CLI when Pak Alfian is ready.
-- Do NOT run from an automated agent against production without approval.
-- Seed rows stay inactive so clients fail open until intentionally enabled.

create table if not exists public.app_update_config (
  platform text primary key,
  min_required_version text not null default '1.0.0',
  min_required_version_code integer not null default 1,
  latest_version text not null default '1.0.133',
  latest_version_code integer not null default 133,
  force_update boolean not null default false,
  title text not null default '',
  message text not null default '',
  store_url text not null default '',
  is_active boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint app_update_config_platform_chk
    check (platform in ('android', 'ios')),
  constraint app_update_config_codes_chk
    check (
      min_required_version_code >= 0
      and latest_version_code >= 0
      and latest_version_code >= min_required_version_code
    )
);

comment on table public.app_update_config is
  'Remote min/latest version policy for native store builds. Android Play is the only client that reads this today; iOS row stays inactive until App Store launch.';

create or replace function public.app_update_config_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists app_update_config_touch on public.app_update_config;
create trigger app_update_config_touch
before update on public.app_update_config
for each row execute function public.app_update_config_touch();

alter table public.app_update_config enable row level security;
alter table public.app_update_config force row level security;

revoke all on table public.app_update_config from anon, authenticated, public;
grant select on table public.app_update_config to anon, authenticated;

drop policy if exists app_update_config_public_read on public.app_update_config;
create policy app_update_config_public_read
  on public.app_update_config
  for select
  to anon, authenticated
  using (is_active = true);

insert into public.app_update_config (
  platform,
  min_required_version,
  min_required_version_code,
  latest_version,
  latest_version_code,
  force_update,
  title,
  message,
  store_url,
  is_active
) values
  (
    'android',
    '1.0.0',
    1,
    '1.0.133',
    133,
    false,
    '',
    '',
    'https://play.google.com/store/apps/details?id=app.bestmuslim',
    false
  ),
  (
    'ios',
    '1.0.133',
    133,
    '1.0.133',
    133,
    false,
    '',
    '',
    '',
    false
  )
on conflict (platform) do nothing;
