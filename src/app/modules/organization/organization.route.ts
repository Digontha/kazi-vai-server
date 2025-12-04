import { Router } from 'express';
import { organizationController } from './organization.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { organizationSchema } from './organization.schema';
import { defineRoutes } from '@/utils/defineRoutes';
import { authMiddleware } from '../auth/auth.middleware';

const organizationRouter = Router();

defineRoutes(organizationRouter, [
  {
    method: 'post',
    path: '/',
    middlewares: [
      validateRequest(organizationSchema.createOrganization),
      authMiddleware.requireAdmin,
    ],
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
    middlewares: [
      validateRequest(organizationSchema.createOrganization),
      authMiddleware.requireAdmin,
    ],
    handler: organizationController.updateOrganizationHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    middlewares: [
      authMiddleware.requireAdmin,
    ],
    handler: organizationController.deleteOrganizationHandler,
  },
  {
    method: 'delete',
    path: '/',
    middlewares: [
      authMiddleware.requireAdmin,
    ],
    handler: organizationController.deleteMultiOrganizationHandler,
  },
  // add other routes as needed
]);

export default organizationRouter;
