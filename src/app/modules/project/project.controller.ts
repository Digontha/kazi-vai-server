import catchAsync from '@/utils/catchAsync';
import { projectService } from './project.service';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { parseField, parseFields } from '@/utils/parseFields';
import { qb } from '@/app/libs/qb';
import ProjectModel from './project.model';

export const projectHandler = catchAsync(async (req, res) => {
  const data = await projectService.createProject(req.body);
  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Project created successfully',
    data,
  });
});

export const getProjectHandler = catchAsync(async (req, res) => {
  const selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined,
    []
  );

  const { meta, data } = await qb(ProjectModel)
    .select(selectedFields)
    .search(req.query.search, ['projectName', 'client', 'requirements'])
    .paginate({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
    })
    .sort('-createdAt')
    .exec();

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Projects retrieved successfully',
    data: { data, meta },
  });
});

export const getProjectByIdHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const project = await projectService.getProjectById(req.params.id, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Project fetched successfully',
    data: project,
  });
});

export const updateProjectHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const project = await projectService.updateProject(
    req.params.id,
    req.body,
    selectedField
  );

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Project updated successfully',
    data: project,
  });
});

export const deleteProjectHandler = catchAsync(async (req, res) => {
  const project = await projectService.deleteProject(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Project deleted successfully',
    data: project,
  });
});

export const projectController = {
  projectHandler,
  getProjectHandler,
  getProjectByIdHandler,
  updateProjectHandler,
  deleteProjectHandler,
};
