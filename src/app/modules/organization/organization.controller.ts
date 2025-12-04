import catchAsync from '@/utils/catchAsync';
import { organizationService } from './organization.service';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { parseField, parseFields } from '@/utils/parseFields';
import { qb } from '@/app/libs/qb';
import OrganizationModel from './organization.model';

export const organizationHandler = catchAsync(async (req, res) => {
  const data = await organizationService.createOrganization(req.body);
  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Organization created successfully',
    data,
  });
});

export const getOrganizationHandler = catchAsync(async (req, res) => {
  let selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined,
    []
  );

  const { meta, data } = await qb(OrganizationModel)
    .select(selectedFields)
    .search(req.query.search, ['name'])
    .paginate({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
    })
    .sort('-createdAt')
    .exec();

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Organizations retrieved successfully',
    data: { data, meta },
  });
});

export const getOrganizationByIdHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const organization = await organizationService.getOrganizationById(req.params.id, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Organization fetched successfully',
    data: organization,
  });
});

export const updateOrganizationHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const organization = await organizationService.updateOrganization(
    req.params.id,
    req.body,
    selectedField
  );

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Organization updated successfully',
    data: organization,
  });
});

export const deleteOrganizationHandler = catchAsync(async (req, res) => {
  const organization = await organizationService.deleteOrganization(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Organization deleted successfully',
    data: organization,
  });
});

export const deleteMultiOrganizationHandler = catchAsync(async (req, res) => {
  const organization = await organizationService.deleteMultiOrganization(req.body.ids);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Organization deleted successfully',
    data: organization,
  });
});

export const organizationController = {
organizationHandler,
getOrganizationHandler,
getOrganizationByIdHandler,
updateOrganizationHandler,
deleteOrganizationHandler,
deleteMultiOrganizationHandler,
};
