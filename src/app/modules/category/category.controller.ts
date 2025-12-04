import catchAsync from '@/utils/catchAsync';
import { categoryService } from './category.service';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { parseField, parseFields } from '@/utils/parseFields';
import { qb } from '@/app/libs/qb';
import CategoryModel from './category.model';

export const createCategoryHandler = catchAsync(async (req, res) => {
  const data = await categoryService.createCategory(req.body);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Category created successfully',
    data,
  });
});

export const getCategoriesHandler = catchAsync(async (req, res) => {
  const selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined,
    []
  );

  const { meta, data } = await qb(CategoryModel)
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
    message: 'Categories fetched successfully',
    data: { data, meta },
  });
});

export const getCategoryByIdHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const category = await categoryService.getCategoryById(req.params.id, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Category fetched successfully',
    data: category,
  });
});

export const updateCategoryHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const category = await categoryService.updateCategory(req.params.id, req.body, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Category updated successfully',
    data: category,
  });
});

export const deleteCategoryHandler = catchAsync(async (req, res) => {
  const category = await categoryService.deleteCategory(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Category deleted successfully',
    data: category,
  });
});

export const deleteMultiCategoryHandler = catchAsync(async (req, res) => {
  console.log(req.body.ids,"req.params.ids")
  const category = await categoryService.deleteMultiCategory(req.body.ids);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Category deleted successfully',
    data: category,
  });
});



export const categoryController = {
   createCategoryHandler,
   getCategoriesHandler,
   getCategoryByIdHandler,
   updateCategoryHandler,
   deleteCategoryHandler,
   deleteMultiCategoryHandler,
};
