import { Router } from 'express';
import userRouter from '../modules/user/user.route';
import authRouter from '../modules/auth/auth.route';
import categoryRouter from '../modules/category/category.route';
import organizationRouter from '../modules/organization/organization.route';
import foodsRouter from '../modules/foods/foods.route';
import ordersRouter from '../modules/orders/orders.route';
import reviewRouter from '../modules/review/review.route';
import transactionRouter from '../modules/transaction/transaction.route';

const router = Router();

const routes = [
  {
    path: '/users',
    router: userRouter,
  },
  {
    path: '/auth',
    router: authRouter,
  },
  {
    path: '/category',
    router: categoryRouter,
  },
  {
    path: '/organization',
    router: organizationRouter,
  },
  {
    path: '/food',
    router: foodsRouter,
  },
  {
    path: '/order',
    router: ordersRouter,
  },
  {
    path: '/review',
    router: reviewRouter,
  },
  {
    path: '/transaction',
    router: transactionRouter,
  },
];

routes.forEach((route) => {
  router.use(route.path, route.router);
});

export default router;
