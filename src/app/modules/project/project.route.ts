import { Router } from 'express';
import { projectController } from './project.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { projectSchema } from './project.schema';
import { defineRoutes } from '@/utils/defineRoutes';

const projectRouter = Router();

defineRoutes(projectRouter, [
  {
    method: 'post',
    path: '/create',
    middlewares: [validateRequest(projectSchema.createProject)],
    handler: projectController.projectHandler,
  },
  {
    method: 'get',
    path: '/',
    handler: projectController.getProjectHandler, // Get all projects
  },
  {
    method: 'get',
    path: '/:id',
    handler: projectController.getProjectByIdHandler, // Get project by ID
  },
  {
    method: 'patch',
    path: '/:id',
    handler: projectController.updateProjectHandler, // Update project
  },
  {
    method: 'delete',
    path: '/:id',
    handler: projectController.deleteProjectHandler, // Delete project
  },
]);

export default projectRouter;
