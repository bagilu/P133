-- P101 platform administration only; execute in the central P101 database.
-- This is not a P133 automatic migration. Verify the existing registration first.
INSERT INTO p101_analytics."TblP101AnalyticsProjects" (project_code, canonical_origin, enabled)
VALUES ('P133', 'https://bagilu.github.io', true)
ON CONFLICT (project_code) DO UPDATE
SET canonical_origin = EXCLUDED.canonical_origin, enabled = EXCLUDED.enabled;

SELECT project_code, canonical_origin, enabled
FROM p101_analytics."TblP101AnalyticsProjects"
WHERE project_code = 'P133';
