// section.controller.ts
import catchAsync from '@/utils/catchAsync';

import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { parseField, parseFields } from '@/utils/parseFields';

import { qb } from '@/app/libs/qb';
import { sectionService } from './logo.service';
import SectionModel from './logo.model';

/**
 * Create Section
 */
export const sectionHandler = catchAsync(async (req, res) => {
  const data = await sectionService.createSection(req.body);
  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Section created successfully',
    data,
  });
});

/**
 * Get All Sections
 */
export const getSectionsHandler = catchAsync(async (req, res) => {
  const selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const { meta, data } = await qb(SectionModel)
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
    message: 'Sections retrieved successfully',
    data: { data, meta },
  });
});

/**
 * Get Section By ID
 */
export const getSectionByIdHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const section = await sectionService.getSectionById(req.params.id, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Section fetched successfully',
    data: section,
  });
});

/**
 * Update Section
 */
export const updateSectionHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const section = await sectionService.updateSection(
    req.params.id,
    req.body,
    selectedField
  );

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Section updated successfully',
    data: section,
  });
});

/**
 * Delete Section
 */
export const deleteSectionHandler = catchAsync(async (req, res) => {
  const section = await sectionService.deleteSection(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Section deleted successfully',
    data: section,
  });
});
