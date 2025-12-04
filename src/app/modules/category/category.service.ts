import { ICategory } from './category.schema';
import CategoryModel from './category.model';
import { BadRequestError, ConflictError } from '@/app/errors/apiError';

const createCategory = async (payload: ICategory) => {
  if (!payload.name || !payload.image) {
    throw new Error('Category name and image are required');
  }

  const exists = await CategoryModel.findOne({ name: payload.name });
  if (exists) {
    throw ConflictError('Category with this name already exists');
  }

  const created = await CategoryModel.create(payload);
  return created;
};

const getCategoryById = async (id: string, selectedField?: string | null) => {
  const category = selectedField
    ? await CategoryModel.findById(id).select(selectedField)
    : await CategoryModel.findById(id);

  if (!category) {
    throw BadRequestError('Category not found');
  }

  return category;
};

const updateCategory = async (
  id: string,
  payload: Partial<ICategory>,
  selectedField?: string | null
) => {
  const updated = selectedField
    ? await CategoryModel.findByIdAndUpdate(id, payload, { new: true }).select(selectedField)
    : await CategoryModel.findByIdAndUpdate(id, payload, { new: true });

  if (!updated) {
    throw BadRequestError('Category not found');
  }

  return updated;
};

const deleteCategory = async (id: string) => {
  const deleted = await CategoryModel.findByIdAndDelete(id);

  if (!deleted) {
    throw BadRequestError('Category not found');
  }

  return deleted;
};

const deleteMultiCategory = async (ids: string) => {
  console.log(ids,"ids")
  const result = await CategoryModel.deleteMany({ _id: { $in: ids } });

  if (result.deletedCount === 0) {
    throw BadRequestError('No categories were deleted');
  }
};

export const categoryService = {
  createCategory,
  getCategoryById,
  updateCategory,
  deleteCategory,
  deleteMultiCategory,
};
