-- ============================================================================
-- SwiftTech Tz — Photos for the three services that only had designed covers
--   computer-software-support, graphic-design-digital-content and
--   website-design-development. Only fills services without an uploaded
--   cover or a chosen photo. Idempotent.
-- ============================================================================

update public.services s
set photo_key = v.photo_key
from (
  values
    ('computer-software-support', 'itSupport'),
    ('graphic-design-digital-content', 'graphicDesign'),
    ('website-design-development', 'websiteDesign')
) as v (slug, photo_key)
where s.slug = v.slug
  and s.cover_image is null
  and s.photo_key is null;
