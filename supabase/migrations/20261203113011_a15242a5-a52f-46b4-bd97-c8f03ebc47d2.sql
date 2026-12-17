DROP POLICY IF EXISTS contact_inquiries_insert_any ON public.contact_inquiries;
CREATE POLICY contact_inquiries_insert_valid ON public.contact_inquiries
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(message)) BETWEEN 1 AND 2000
);