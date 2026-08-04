-- Add a permanent catch-all category for general services.
-- PostgreSQL requires enum values to be committed before they are used by later statements.

alter type public.product_category add value if not exists 'layanan_umum';
