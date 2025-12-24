import { z } from 'zod';

const createLogo = z.object({
  body: z.object({
    name: z.string({ required_error: 'Logo name is required' }),
  }),
});

// Add other schemas here as needed
// export const updateLogo = z.object({...});

export const logoSchema = {
  createLogo,
  // updateLogo,
};

// Type export for mongoose schema
export type ILogo = z.infer<typeof createLogo>['body'];
