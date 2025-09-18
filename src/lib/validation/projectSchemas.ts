import { z } from 'zod';
import { PROJECT_STATUSES } from '../../types/project';
import { slugify } from '../../utils/slugify';

export const projectBaseFields = {
  title: z.string().min(3).max(120),
  description: z.string().min(10).max(2000),
  status: z.enum(PROJECT_STATUSES),
  category: z.string().max(60).optional().nullable(),
  tech_stack: z.array(z.string().max(40)).max(30).optional().nullable(),
  progress: z.number().int().min(0).max(100).optional().nullable(),
  problem_statement: z.string().max(4000).optional().nullable(),
  solution_overview: z.string().max(8000).optional().nullable(),
  timeline: z.string().max(1000).optional().nullable(),
  effort_hours: z.number().int().min(0).max(100000).optional().nullable(),
  featured: z.boolean().optional().nullable(),
  cover_image_url: z.string().url().max(500).optional().nullable(),
};

export const projectCreateSchema = z.object({
  ...projectBaseFields,
  slug: z.string().min(3).max(140).optional(), // will be generated from title if not provided
});

export const projectUpdateSchema = z.object({
  id: z.string().uuid(),
  ...projectBaseFields,
  slug: z.string().min(3).max(140).optional(),
});

export type ProjectCreateInput = z.infer<typeof projectCreateSchema>;
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;

export function ensureSlug(input: { title: string; slug?: string }) {
  return input.slug ? slugify(input.slug) : slugify(input.title);
}
