import { Router } from 'express';
import { foodsController } from './foods.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { foodsSchema } from './foods.schema';
import { defineRoutes } from '@/utils/defineRoutes';

const foodsRouter = Router();

defineRoutes(foodsRouter, [
  {
    method: 'post',
    path: '/',
    middlewares: [validateRequest(foodsSchema.createFoods)],
    handler: foodsController.createFoodsHandler,
  },
  {
    method: 'get',
    path: '/',
    handler: foodsController.getFoodsHandler,
  },
  {
    method: 'get',
    path: '/:id',
    handler: foodsController.getFoodsByIdHandler,
  },
  {
    method: 'put',
    path: '/:id',
    middlewares: [validateRequest(foodsSchema.createFoods)],
    handler: foodsController.updateFoodsHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    handler: foodsController.deleteFoodsHandler,
  },
  // add other routes as needed
]);

export default foodsRouter;
