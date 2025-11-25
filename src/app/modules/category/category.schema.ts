import { z } from 'zod';

const createCategory = z.object({
  body: z.object({
    name: z.string({ required_error: 'Category name is required' }),
    image: z.string({ required_error: 'Category name is required' }),
  }),
});

// Add other schemas here as needed
// export const updateCategory = z.object({...});

export const categorySchema = {
  createCategory,
  // updateCategory,
};

// Type export for mongoose schema
export type ICategory = z.infer<typeof createCategory>['body'];
