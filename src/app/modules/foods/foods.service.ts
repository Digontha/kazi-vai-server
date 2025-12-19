import { IFoods } from './foods.schema';
import FoodsModel from './foods.model';
import { BadRequestError, ConflictError } from '@/app/errors/apiError';

// ✅ CREATE
const createFoods = async (payload: IFoods) => {
  if (!payload.title || !payload.price) {
    throw BadRequestError('Food title and price are required');
  }

  // Optional duplicate check (same food in same org)
  const exists = await FoodsModel.findOne({
    title: payload.title,
    organizationRefId: payload.organizationRefId,
  });

  if (exists) {
    throw ConflictError('Food with this title already exists');
  }

  const created = await FoodsModel.create(payload);
  return created;
};

// ✅ GET SINGLE
const getFoodsById = async (id: string, selectedField?: string | null) => {
  const food = selectedField
    ? await FoodsModel.findById(id)
        .select(selectedField)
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
    : await FoodsModel.findById(id)
        .populate([
          {
            path: 'organizationRefId',
            select: 'name logo',
          },
          {
            path: 'categoryId',
            select: 'name image',
          },
        ]);

  if (!food) {
    throw BadRequestError('Food not found');
  }

  return food;
};

// ✅ UPDATE
const updateFoods = async (id: string, payload: Partial<IFoods>, selectedField?: string | null) => {
  const food = selectedField
    ? await FoodsModel.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
      }).select(selectedField)
    : await FoodsModel.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
      });

  if (!food) {
    throw BadRequestError('Food not found');
  }

  return food;
};

// ✅ DELETE
const deleteFoods = async (id: string) => {
  const food = await FoodsModel.findByIdAndDelete(id);

  if (!food) {
    throw BadRequestError('Food not found');
  }

  return food;
};

const deleteMultiFoods = async (ids: string) => {
  const result = await FoodsModel.deleteMany({ _id: { $in: ids } });
  if (result.deletedCount === 0) {
    throw BadRequestError('No foods were deleted');
  }
};

export const foodsService = {
  createFoods,
  getFoodsById,
  updateFoods,
  deleteFoods,
  deleteMultiFoods,
};
