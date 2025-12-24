import { Router } from 'express';
import { AuthRoutes } from '../modules/user/user.route';
import projectRouter from '../modules/project/project.route';
import sectionRouter from '../modules/logo/logo.route';

const router = Router();

const routes = [
  {
    path: '/auth',
    router: AuthRoutes,
  },
  {
    path: '/project',
    router: projectRouter,
  },
  {
    path: '/logo',
    router: sectionRouter,
  },

];

routes.forEach((route) => {
  router.use(route.path, route.router);
});

export default router;
