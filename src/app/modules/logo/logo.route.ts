import { defineRoutes } from '@/utils/defineRoutes';
import { Router } from 'express';
import { deleteSectionHandler, getSectionByIdHandler, getSectionsHandler, sectionHandler, updateSectionHandler } from './logo.controller';


const sectionRouter = Router();

defineRoutes(sectionRouter, [
  {
    method: 'post',
    path: '/create',
    handler: sectionHandler,
  },
  {
    method: 'get',
    path: '/',
    handler: getSectionsHandler,
  },
  {
    method: 'get',
    path: '/:id',
    handler: getSectionByIdHandler,
  },
  {
    method: 'patch',
    path: '/:id',

    handler: updateSectionHandler,
  },
  {
    method: 'delete',
    path: '/:id',
    handler: deleteSectionHandler,
  },
]);

export default sectionRouter;
