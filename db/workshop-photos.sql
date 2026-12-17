-- ============================================================================
-- SwiftTech Tz — use the workshop's own photos (Proteus designs, robot car,
-- IoT device, soldering, team) as course and service images.
-- Only rows still on their original built-in photo and without an uploaded
-- cover are changed, so admin choices are kept.
-- ============================================================================

update public.courses c set photo_key = v.new_key
from (values
  ('proteus-for-beginners', 'breadboardCircuit', 'proteusSchematic'),
  ('introduction-to-pcb-design', 'esp32', 'pcb3dBoard'),
  ('reading-electronic-circuit-diagrams', 'breadboardCircuit', 'schematicLedChaser'),
  ('sensors-actuators-basics', 'ultrasonic', 'robotCar'),
  ('introduction-to-iot', 'esp32', 'iotPrototype'),
  ('basic-electronics-soldering', 'solderingIron', 'studentsSoldering'),
  ('basic-electronics-troubleshooting', 'workbench', 'workbenchTools')
) as v(slug, old_key, new_key)
where c.slug = v.slug
  and c.cover_image is null
  and (c.photo_key is null or c.photo_key = v.old_key);

update public.services s set photo_key = v.new_key
from (values
  ('electronics-design-simulation', 'breadboardCircuit', 'proteusSchematic'),
  ('pcb-design-fabrication', 'esp32', 'pcb3dRender'),
  ('engineering-project-development', 'workbench', 'robotCar'),
  ('technology-training-digital-skills', 'students', 'workshopTeam')
) as v(slug, old_key, new_key)
where s.slug = v.slug
  and s.cover_image is null
  and (s.photo_key is null or s.photo_key = v.old_key);
