import { Router } from 'express';
import { organizationController } from './organization.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { organizationSchema } from './organization.schema';
import { defineRoutes } from '@/utils/defineRoutes';

const organizationRouter = Router();

defineRoutes(organizationRouter, [
  {
    method: 'post',
    path: '/',
    middlewares: [validateRequest(organizationSchema.createOrganization)],
    handler: organizationController.organizationHandler,
  },
  {
    method: 'get',
    path: '/',
    handler: organizationController.getOrganizationHandler,
  },
  {
    method: 'get',
    path: '/:id',
    handler: organizationController.getOrganizationByIdHandler,
  },
  {
    method: 'put',
    path: '/:id',
    handler: organizationController.updateOrganizationHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    handler: organizationController.deleteOrganizationHandler,
  },
  // add other routes as needed
]);

export default organizationRouter;
