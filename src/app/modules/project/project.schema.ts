import { z } from 'zod';

const createProject = z.object({
  body: z.object({
    projectName: z.string({ required_error: 'Project name is required' }),
    client: z.string({ required_error: 'Client name is required' }),
    requirements: z.string({ required_error: 'Requirements are required' }),
    liveLink: z.string().optional(),
    image: z.string().optional(),
  }),
});

export const projectSchema = {
  createProject,
};

export type IProject = z.infer<typeof createProject>['body'];
