-- 스팅 관리형 독서실 카페 게시판 무료 DB(Supabase) 테이블 생성 SQL
-- Supabase 프로젝트 생성 후 SQL Editor에 붙여넣고 Run을 누르시면 됩니다.

create table if not exists consult_posts (
  id bigint generated always as identity primary key,
  category text not null,
  title text not null,
  author text not null,
  phone text default '',
  date text not null,
  secret boolean default true,
  password text default '1234',
  content text not null,
  reply text default '',
  created_at timestamptz default now()
);

create table if not exists free_posts (
  id bigint generated always as identity primary key,
  notice boolean default false,
  title text not null,
  author text not null,
  date text not null,
  password text default '',
  content text not null,
  comments jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table consult_posts enable row level security;
alter table free_posts enable row level security;

create policy "Allow public read/write consult" on consult_posts
  for all using (true) with check (true);

create policy "Allow public read/write free" on free_posts
  for all using (true) with check (true);

create table if not exists admin_settings (
  key text primary key,
  value text not null
);

alter table admin_settings enable row level security;

create policy "Allow public read/write admin_settings" on admin_settings
  for all using (true) with check (true);

insert into admin_settings (key, value)
values ('admin_password', 'sting2026')
on conflict (key) do nothing;

