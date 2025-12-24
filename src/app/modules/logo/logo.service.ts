// section.service.ts

import { BadRequestError, ConflictError } from '@/app/errors/apiError';
import SectionModel, { ISection } from './logo.model';

/**
 * Create Section
 */
const createSection = async (payload: ISection) => {
  if (!payload.name || !payload.logo) {
    throw BadRequestError('Section name and logo are required');
  }

  const existing = await SectionModel.findOne({ name: payload.name });
  if (existing) {
    throw ConflictError('Section with this name already exists');
  }

  const created = await SectionModel.create(payload);
  return created;
};

/**
 * Get All Sections
 */
const getAllSections = async (options: {
  page?: number;
  limit?: number;
  search?: string;
  fields?: string | null;
}) => {
  const { page = 1, limit = 10, search, fields } = options;

  let query = SectionModel.find();

  if (search) {
    query = query.find({ name: { $regex: search, $options: 'i' } });
  }

  if (fields) {
    query = query.select(fields);
  }

  const total = await SectionModel.countDocuments(query.getFilter());
  const data = await query
    .skip((page - 1) * limit)
    .limit(limit)
    .sort('-createdAt')
    .exec();

  const meta = {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };

  return { data, meta };
};

/**
 * Get Section By ID
 */
const getSectionById = async (id: string, selectedField?: string | null) => {
  const section = selectedField
    ? await SectionModel.findById(id).select(selectedField)
    : await SectionModel.findById(id);

  if (!section) {
    throw BadRequestError('Section not found');
  }

  return section;
};

/**
 * Update Section
 */
const updateSection = async (
  id: string,
  payload: Partial<ISection>,
  selectedField?: string | null
) => {
  const section = selectedField
    ? await SectionModel.findByIdAndUpdate(id, payload, { new: true }).select(
        selectedField
      )
    : await SectionModel.findByIdAndUpdate(id, payload, { new: true });

  if (!section) {
    throw BadRequestError('Section not found');
  }

  return section;
};

/**
 * Delete Section
 */
const deleteSection = async (id: string) => {
  const section = await SectionModel.findByIdAndDelete(id);

  if (!section) {
    throw BadRequestError('Section not found');
  }

  return section;
};

export const sectionService = {
  createSection,
  getAllSections,
  getSectionById,
  updateSection,
  deleteSection,
};
