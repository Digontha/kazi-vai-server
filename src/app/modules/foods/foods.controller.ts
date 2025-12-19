import catchAsync from '@/utils/catchAsync';
import { foodsService } from './foods.service';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { parseField, parseFields } from '@/utils/parseFields';

import FoodsModel from './foods.model';
import { qb } from '@/app/libs/qb';

// ✅ CREATE
export const createFoodsHandler = catchAsync(async (req, res) => {
  const data = await foodsService.createFoods(req.body);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Foods created successfully',
    data,
  });
});

// ✅ GET ALL
export const getFoodsHandler = catchAsync(async (req, res) => {
  const selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const { meta, data } = await qb(FoodsModel)
    .select(selectedFields)
    .search(req.query.search, ['title', 'description'])
    .filter({
      organizationRefId: req.query.organizationRefId,
      categoryId: req.query.categoryId,
      type: req.query.type,
    })
    .populate([
      {
        path: 'organizationRefId',
        select: 'name logo',
      },
      {
        path: 'categoryId',
        select: 'name image',
      },
    ])

    .paginate({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
    })
    .sort('-createdAt')
    .exec();

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Foods retrieved successfully',
    data: { data, meta },
  });
});

// ✅ GET SINGLE
export const getFoodsByIdHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const food = await foodsService.getFoodsById(req.params.id, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Food fetched successfully',
    data: food,
  });
});

// ✅ UPDATE
export const updateFoodsHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const food = await foodsService.updateFoods(req.params.id, req.body, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Food updated successfully',
    data: food,
  });
});

// ✅ DELETE
export const deleteFoodsHandler = catchAsync(async (req, res) => {
  const food = await foodsService.deleteFoods(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Food deleted successfully',
    data: food,
  });
});

export const deleteMultiFoodsHandler = catchAsync(async (req, res) => {
  const foods = await foodsService.deleteMultiFoods(req.body.ids);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Foods deleted successfully',
    data: foods,
  });
});

export const foodsController = {
  createFoodsHandler,
  getFoodsHandler,
  getFoodsByIdHandler,
  updateFoodsHandler,
  deleteFoodsHandler,
  deleteMultiFoodsHandler,
};
