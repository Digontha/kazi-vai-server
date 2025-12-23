import { IReview } from './review.schema';
import ReviewModel from './review.model';
import { BadRequestError } from '@/app/errors/apiError';

const createReview = async (payload: IReview) => {
  if (!payload.name || !payload.review || !payload.rating) {
    throw new Error('Name, review, and rating are required');
  }

  const created = await ReviewModel.create(payload);
  return created;
};

const getReviewById = async (id: string, selectedField?: string | null) => {
  const review = selectedField
    ? await ReviewModel.findById(id).select(selectedField)
    : await ReviewModel.findById(id);

  if (!review) {
    throw BadRequestError('Review not found');
  }

  return review;
};

const updateReview = async (
  id: string,
  payload: Partial<IReview>,
  selectedField?: string | null
) => {
  const updated = selectedField
    ? await ReviewModel.findByIdAndUpdate(id, payload, { new: true }).select(selectedField)
    : await ReviewModel.findByIdAndUpdate(id, payload, { new: true });

  if (!updated) {
    throw BadRequestError('Review not found');
  }

  return updated;
};

const deleteReview = async (id: string) => {
  const deleted = await ReviewModel.findByIdAndDelete(id);

  if (!deleted) {
    throw BadRequestError('Review not found');
  }

  return deleted;
};

const deleteMultiReview = async (ids: string[]) => {
  console.log(ids, "ids");
  const result = await ReviewModel.deleteMany({ _id: { $in: ids } });

  if (result.deletedCount === 0) {
    throw BadRequestError('No reviews were deleted');
  }
  
  return result;
};

export const reviewService = {
  createReview,
  getReviewById,
  updateReview,
  deleteReview,
  deleteMultiReview,
};