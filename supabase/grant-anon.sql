-- Grant anon role read access to tables (RLS handles row-level security)
GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE ON SEQUENCES TO anon;

-- Grant anon role insert access to tables where public insert is allowed
GRANT INSERT ON public.listings TO anon;
GRANT INSERT ON public.bookings TO anon;
GRANT INSERT ON public.condition_reports TO anon;
GRANT INSERT ON public.issues TO anon;
GRANT INSERT ON public.reviews TO anon;
GRANT INSERT ON public.product_requests TO anon;
GRANT INSERT ON public.audit_logs TO anon;
GRANT INSERT ON public.profiles TO anon;

-- Grant anon role update access to tables where users update own rows
GRANT UPDATE ON public.profiles TO anon;
GRANT UPDATE ON public.bookings TO anon;
