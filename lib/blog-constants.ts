export const POST_CATEGORIES = [
  'SEO',
  'Development',
  'GroHubz',
  'Marketing',
  'Lessons Learned',
  'Experiments',
] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];
export type PostStatus = 'draft' | 'published';
