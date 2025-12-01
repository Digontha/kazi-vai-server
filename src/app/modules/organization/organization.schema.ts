import { z } from 'zod';

const createOrganization = z.object({
  body: z.object({
    name: z.string({ required_error: 'Organization name is required' }),
    logo: z.string({ required_error: 'Organization logo is required' }),
  }),
});

// Add other schemas here as needed
// export const updateOrganization = z.object({...});

export const organizationSchema = {
  createOrganization,
  // updateOrganization,
};

// Type export for mongoose schema
export type IOrganization = z.infer<typeof createOrganization>['body'];
