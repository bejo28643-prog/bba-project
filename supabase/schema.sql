-- BorrowBazar Supabase schema
-- Run this in Supabase SQL Editor (Dashboard -> SQL Editor -> New query)

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  email text,
  city text,
  area text,
  bio text,
  role text default 'member' check (role in ('member', 'admin')),
  status text default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz default now()
);

create table if not exists public.listings (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  category_slug text not null,
  brand text,
  description text,
  condition text check (condition in ('Like new', 'Good', 'Fair')),
  condition_notes text,
  existing_damage text,
  rental_rules text[],
  return_expectations text,
  retail_value_pkr integer,
  daily_rate_pkr integer not null,
  deposit_pkr integer default 0,
  delivery_available boolean default false,
  delivery_fee_pkr integer default 0,
  return_fee_pkr integer default 0,
  pickup_note text,
  city text,
  area text,
  min_rental_days integer default 1,
  max_rental_days integer default 14,
  status text default 'published' check (status in ('published', 'draft', 'suspended')),
  owner_id uuid references public.profiles(id),
  image_url text,
  created_at timestamptz default now()
);

create table if not exists public.bookings (
  id uuid default gen_random_uuid() primary key,
  listing_id uuid references public.listings(id) on delete cascade,
  borrower_id uuid references public.profiles(id),
  start_date date not null,
  end_date date not null,
  rental_days integer not null,
  daily_rate_pkr integer not null,
  rental_fee_pkr integer not null,
  commission_bps integer default 2500,
  platform_commission_pkr integer not null,
  lender_share_pkr integer not null,
  deposit_pkr integer default 0,
  delivery_fee_pkr integer default 0,
  return_fee_pkr integer default 0,
  estimated_total_pkr integer not null,
  status text default 'pending' check (status in ('pending', 'accepted', 'completed', 'cancelled')),
  created_at timestamptz default now()
);

create table if not exists public.condition_reports (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references public.bookings(id) on delete cascade,
  stage text check (stage in ('dispatch', 'receipt', 'return')),
  recorded_by uuid references public.profiles(id),
  condition_notes text,
  existing_damage text,
  overall_condition text check (overall_condition in ('like-new', 'good', 'fair', 'damaged')),
  photos jsonb default '[]',
  created_at timestamptz default now()
);

create table if not exists public.issues (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references public.bookings(id) on delete cascade,
  reported_by uuid references public.profiles(id),
  issue_type text check (issue_type in ('damage', 'late-return', 'missing-parts', 'not-as-described', 'other')),
  title text,
  description text,
  evidence jsonb default '[]',
  proposed_deduction_pkr integer,
  status text default 'open' check (status in ('open', 'under-review', 'resolved', 'rejected')),
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  review_notes text,
  resolution text,
  created_at timestamptz default now()
);

create table if not exists public.reviews (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references public.bookings(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete cascade,
  reviewer_id uuid references public.profiles(id),
  reviewee_id uuid references public.profiles(id),
  rating integer check (rating >= 1 and rating <= 5),
  title text,
  comment text,
  verified boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.product_requests (
  id uuid default gen_random_uuid() primary key,
  requester_id uuid references auth.users on delete cascade,
  item_name text not null,
  needed_from date,
  needed_to date,
  city text,
  status text default 'open' check (status in ('open', 'fulfilled', 'closed')),
  created_at timestamptz default now()
);

create table if not exists public.audit_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id),
  action text,
  details jsonb default '{}',
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'display_name', ''),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.bookings enable row level security;
alter table public.condition_reports enable row level security;
alter table public.issues enable row level security;
alter table public.reviews enable row level security;
alter table public.product_requests enable row level security;
alter table public.audit_logs enable row level security;

create policy "Public profiles viewable" on public.profiles for select using (true);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Users view own requests" on public.product_requests for select using (auth.uid() = requester_id);
create policy "Authenticated users create requests" on public.product_requests for insert with check (auth.uid() = requester_id);

create policy "Published listings viewable" on public.listings for select using (status = 'published' or auth.uid() = owner_id);
create policy "Owners insert listings" on public.listings for insert with check (auth.uid() = owner_id);
create policy "Owners update listings" on public.listings for update using (auth.uid() = owner_id);
create policy "Owners delete listings" on public.listings for delete using (auth.uid() = owner_id);

create policy "Booking parties view" on public.bookings for select using (
  auth.uid() = borrower_id or auth.uid() = (select owner_id from public.listings where id = listing_id)
);
create policy "Borrowers create bookings" on public.bookings for insert with check (auth.uid() = borrower_id);
create policy "Lenders update booking status" on public.bookings for update using (
  auth.uid() = (select owner_id from public.listings where id = listing_id)
);

create policy "Condition reports viewable by parties" on public.condition_reports for select using (
  auth.uid() = recorded_by or
  auth.uid() = (select borrower_id from public.bookings where id = booking_id) or
  auth.uid() = (select owner_id from public.listings where id = (select listing_id from public.bookings where id = booking_id))
);
create policy "Condition reports insert by recorder" on public.condition_reports for insert with check (auth.uid() = recorded_by);

create policy "Issues viewable by parties" on public.issues for select using (
  auth.uid() = reported_by or
  auth.uid() = (select borrower_id from public.bookings where id = booking_id) or
  auth.uid() = (select owner_id from public.listings where id = (select listing_id from public.bookings where id = booking_id))
);
create policy "Issues insert by reporter" on public.issues for insert with check (auth.uid() = reported_by);

create policy "Verified reviews viewable" on public.reviews for select using (verified = true or auth.uid() = reviewer_id or auth.uid() = reviewee_id);
create policy "Users create reviews" on public.reviews for insert with check (auth.uid() = reviewer_id);
