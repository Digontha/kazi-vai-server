import { Router } from 'express';
import { reviewController } from './review.controller';
import validateRequest from '@/app/middlewares/validateRequest';
import { reviewSchema } from './review.schema';
import { defineRoutes } from '@/utils/defineRoutes';
import { authMiddleware } from '../auth/auth.middleware';

const reviewRouter = Router();

defineRoutes(reviewRouter, [
  {
    method: 'post',
    path: '/',
    middlewares: [validateRequest(reviewSchema.createReview),authMiddleware.requireAdmin],
    handler: reviewController.createReviewHandler,
  },
  {
    method: 'get',
    path: '/',
    handler: reviewController.getReviewsHandler,
  },
  {
    method: 'get',
    path: '/:id',
    handler: reviewController.getReviewByIdHandler,
  },
  {
    method: 'put',
    path: '/:id',
    middlewares:[authMiddleware.requireAdmin],
    handler: reviewController.updateReviewHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    middlewares:[authMiddleware.requireAdmin],
    handler: reviewController.deleteReviewHandler,
  },
  {
    method: 'delete',
    path: '/',
    middlewares:[authMiddleware.requireAdmin],
    handler: reviewController.deleteMultiReviewHandler,
  },
  // add other routes as needed
]);

export default reviewRouter;
