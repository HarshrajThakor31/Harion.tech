export const PROJECT_STATUSES = [
  'future',
  'ongoing',
  'completed',
  'archived'
] as const;

export type ProjectStatus = typeof PROJECT_STATUSES[number];

// Legacy mappings to maintain backward compatibility during migration
export const LEGACY_STATUS_MAP: Record<string, ProjectStatus> = {
  planning: 'future',
  'in-progress': 'ongoing',
  completed: 'completed',
  archived: 'archived',
};

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: ProjectStatus;
  progress?: number | null; // 0-100 for ongoing/future initiatives
  category?: string | null;
  tech_stack?: string[] | null;
  created_at?: string;
  updated_at?: string;
  // Optional extended case study fields
  problem_statement?: string | null;
  solution_overview?: string | null;
  timeline?: string | null; // Could be ISO range or narrative
  effort_hours?: number | null;
  featured?: boolean | null;
  // Media
  cover_image_url?: string | null;
}

export function normalizeStatus(raw: string): ProjectStatus {
  if ((PROJECT_STATUSES as readonly string[]).includes(raw)) return raw as ProjectStatus;
  const mapped = LEGACY_STATUS_MAP[raw];
  return mapped ?? 'future';
}
