import { IOrganization } from './organization.schema';
import OrganizationModel from './organization.model';
import { BadRequestError, ConflictError } from '@/app/errors/apiError';

const createOrganization = async (payload: IOrganization) => {
  if (!payload.name || !payload.logo) {
    throw BadRequestError('Organization name and logo are required');
  }

  const existingOrg = await OrganizationModel.findOne({ name: payload.name });
  if (existingOrg) {
    throw ConflictError('Organization with this name already exists');
  }

  const created = await OrganizationModel.create(payload);
  return created;
};

const getOrganizationById = async (id: string, selectedField?: string | null) => {
  const organization = selectedField
    ? await OrganizationModel.findById(id).select(selectedField)
    : await OrganizationModel.findById(id);

  if (!organization) {
    throw BadRequestError('Organization not found');
  }
  return organization;
};

const updateOrganization = async (
  id: string,
  payload: Partial<IOrganization>,
  selectedField?: string | null
) => {
  const organization = selectedField
    ? await OrganizationModel.findByIdAndUpdate(id, payload, { new: true }).select(selectedField)
    : await OrganizationModel.findByIdAndUpdate(id, payload, { new: true });

  if (!organization) {
    throw BadRequestError('Organization not found');
  }
  return organization;
};

const deleteOrganization = async (id: string) => {
  const organization = await OrganizationModel.findByIdAndDelete(id);
  if (!organization) {
    throw BadRequestError('Organization not found');
  }
  return organization;
};

const deleteMultiOrganization = async (ids: string) => {
  const result = await OrganizationModel.deleteMany({ _id: { $in: ids } });
  if (result.deletedCount === 0) {
    throw BadRequestError('No categories were deleted');
  }
};

export const organizationService = {
  createOrganization,
  getOrganizationById,
  updateOrganization,
  deleteOrganization,
  deleteMultiOrganization,
};
