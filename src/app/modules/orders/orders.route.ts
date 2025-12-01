import { Router } from 'express';
import { ordersController } from './orders.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { ordersSchema } from './orders.schema';
import { defineRoutes } from '@/utils/defineRoutes';

const ordersRouter = Router();

defineRoutes(ordersRouter, [
  {
    method: 'post',
    path: '/',
    middlewares: [validateRequest(ordersSchema.createOrders)],
    handler: ordersController.createOrdersHandler,
  },
  {
    method: 'get',
    path: '/',
    handler: ordersController.getOrdersHandler,
  },
  {
    method: 'get',
    path: '/:id',
    handler: ordersController.getOrderByIdHandler,
  },
  {
    method: 'put',
    path: '/:id',
    handler: ordersController.updateOrderHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    handler: ordersController.deleteOrderHandler,
  },
  // add other routes as needed
]);

export default ordersRouter;
