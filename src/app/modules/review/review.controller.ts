import catchAsync from '@/utils/catchAsync';
import { reviewService } from './review.service';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { parseField, parseFields } from '@/utils/parseFields';
import { qb } from '@/app/libs/qb';
import ReviewModel from './review.model';

export const createReviewHandler = catchAsync(async (req, res) => {
  const data = await reviewService.createReview(req.body);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Review created successfully',
    data,
  });
});

export const getReviewsHandler = catchAsync(async (req, res) => {
  const selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined,
    []
  );

  // Search logic searches in 'name' and 'review' fields
  const { meta, data } = await qb(ReviewModel)
    .select(selectedFields)
    .search(req.query.search, ['name', 'review'])
    .paginate({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
    })
    .sort('-createdAt')
    .exec();

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Reviews fetched successfully',
    data: { data, meta },
  });
});

export const getReviewByIdHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const review = await reviewService.getReviewById(req.params.id, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Review fetched successfully',
    data: review,
  });
});

export const updateReviewHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const review = await reviewService.updateReview(req.params.id, req.body, selectedField);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Review updated successfully',
    data: review,
  });
});

export const deleteReviewHandler = catchAsync(async (req, res) => {
  const review = await reviewService.deleteReview(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Review deleted successfully',
    data: review,
  });
});

export const deleteMultiReviewHandler = catchAsync(async (req, res) => {
  console.log(req.body.ids, "req.body.ids");
  const result = await reviewService.deleteMultiReview(req.body.ids);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Reviews deleted successfully',
    data: result,
  });
});

export const reviewController = {
   createReviewHandler,
   getReviewsHandler,
   getReviewByIdHandler,
   updateReviewHandler,
   deleteReviewHandler,
   deleteMultiReviewHandler,
};