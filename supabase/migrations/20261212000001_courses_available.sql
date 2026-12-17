-- ============================================================================
-- SwiftTech Tz — open every Academy course that now has full notes, labs and
-- a final exam built into the site. Admins can still change a course's status
-- later in Admin → Academy. Safe to run more than once.
-- ============================================================================

update public.courses
set availability = 'available',
    updated_at = now()
where slug in (
  'microsoft-word-document-formatting',
  'microsoft-excel-for-beginners',
  'powerpoint-presentation-skills',
  'pdf-digital-document-management',
  'google-workspace-essentials',
  'canva-for-beginners',
  'graphic-design-fundamentals',
  'video-editing-with-capcut',
  'smartphone-photography',
  'digital-marketing-basics',
  'social-media-management',
  'basic-bookkeeping-with-excel',
  'introduction-to-freelancing',
  'python-programming-for-beginners',
  'basic-computer-skills',
  'ai-tools-for-everyday-productivity',
  'internet-cybersecurity-awareness',
  'effective-communication-skills',
  'cv-writing-job-application-skills',
  'time-management-productivity',
  'introduction-to-electronics',
  'using-a-digital-multimeter',
  'breadboard-basic-circuit-building',
  'basic-electronics-soldering',
  'electronic-components-identification-testing',
  'basic-electronics-troubleshooting',
  'arduino-for-beginners',
  'esp32-for-beginners',
  'sensors-actuators-basics',
  'introduction-to-iot',
  'reading-electronic-circuit-diagrams',
  'proteus-for-beginners',
  'ltspice-for-beginners',
  'introduction-to-pcb-design',
  'solar-energy-fundamentals',
  'batteries-charging-basics',
  'dc-power-supply-basics',
  'basic-electrical-safety-wiring-awareness',
  'wifi-router-configuration',
  'basic-lan-networking',
  'computer-networking-fundamentals',
  'introduction-to-fiber-optics'
)
and availability is distinct from 'available';
