import { defineCollection, z } from 'astro:content';

// Publish rule, for everything: private by default.
// Nothing is visible unless BOTH are set:
//   published: true AND draft: false
// If either is missing, the item stays invisible.
const base = z.object({
  title: z.string(),
  date: z.date().optional(),
  updated: z.date().optional(),
  draft: z.boolean().default(true),
  published: z.boolean().default(false),
  tags: z.array(z.string()).default([])
});

// Books get a version too, so a book can grow in place like a repo.
// A whole book is published only when its index.md is published.
// A chapter is visible only when the book AND that chapter are published.
const book = base.extend({
  version: z.string().optional()
});

const isPublished = (data: { draft: boolean; published: boolean }) =>
  data.published === true && data.draft === false;

export const collections = {
  // One folder per book: books/<slug>/index.md + chapters in the same folder.
  // A new book is just a new folder. No code change, no move.
  books: defineCollection({ type: 'content', schema: book }),
  blog: defineCollection({ type: 'content', schema: base }),
  diary: defineCollection({ type: 'content', schema: base }),
  // Random thoughts: one file per thought, edited in place.
  // Update the file and bump `updated:`, don't create a v2 file.
  thoughts: defineCollection({ type: 'content', schema: base }),
  notes: defineCollection({ type: 'content', schema: base })
};

export { isPublished };
