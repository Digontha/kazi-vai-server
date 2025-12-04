import { Router } from 'express';
import { categoryController } from './category.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { categorySchema } from './category.schema';
import { defineRoutes } from '@/utils/defineRoutes';

const categoryRouter = Router();

defineRoutes(categoryRouter, [
  {
    method: 'post',
    path: '/',
    middlewares: [validateRequest(categorySchema.createCategory)],
    handler: categoryController.createCategoryHandler,
  },
  {
    method: 'get',
    path: '/',
    // middlewares: [validateRequest(categorySchema.createCategory)],
    handler: categoryController.getCategoriesHandler,
  },
  {
    method: 'get',
    path: '/:id',
    // middlewares: [validateRequest(categorySchema.createCategory)],
    handler: categoryController.getCategoryByIdHandler,
  },
  {
    method: 'put',
    path: '/:id',
    middlewares: [validateRequest(categorySchema.createCategory)],
    handler: categoryController.updateCategoryHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    // middlewares: [validateRequest(categorySchema.createCategory)],
    handler: categoryController.deleteCategoryHandler,
  },
  {
    method: 'delete',
    path: '/',
    // middlewares: [validateRequest(categorySchema.createCategory)],
    handler: categoryController.deleteMultiCategoryHandler,
  },
  // add other routes as needed
]);

export default categoryRouter;
