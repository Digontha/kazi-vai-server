import { Router } from 'express';
import { transactionController } from './transaction.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { defineRoutes } from '@/utils/defineRoutes';
import { transactionValidation } from './transaction.schema';
import { authMiddleware } from '../auth/auth.middleware';

const transactionRouter = Router();

defineRoutes(transactionRouter, [
  {
    method: 'post',
    path: '/create',
    middlewares: [validateRequest(transactionValidation.createTransaction)],
    handler: transactionController.createTransactionHandler,
  },
  {
    method: 'get',
    path: '/',
    middlewares: [authMiddleware.requireAdmin],
    handler: transactionController.getAllTransactionsHandler,
  },
  {
    method: 'get',
    path: '/my-transactions',
    handler: transactionController.getMyTransactionsHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    handler: transactionController.deleteTransactionHandler,
  },
  {
    method: 'delete',
    path: '/',
    handler: transactionController.deleteMultiTransactionHandler,
  },
]);

export default transactionRouter;
