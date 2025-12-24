import { IProject } from './project.schema';
import ProjectModel from './project.model';
import { BadRequestError, ConflictError } from '@/app/errors/apiError';

const createProject = async (payload: IProject) => {
  if (!payload.projectName || !payload.client || !payload.requirements) {
    throw  BadRequestError('Project name, client and requirements are required');
  }

  const exists = await ProjectModel.findOne({ projectName: payload.projectName });
  if (exists) throw ConflictError('Project with this name already exists');

  return await ProjectModel.create(payload);
};

const getProjectById = async (id: string, selectedField?: string | null) => {
  const project = selectedField
    ? await ProjectModel.findById(id).select(selectedField)
    : await ProjectModel.findById(id);

  if (!project) throw  BadRequestError('Project not found');
  return project;
};

const updateProject = async (
  id: string,
  payload: Partial<IProject>,
  selectedField?: string | null
) => {
  const project = selectedField
    ? await ProjectModel.findByIdAndUpdate(id, payload, { new: true }).select(selectedField)
    : await ProjectModel.findByIdAndUpdate(id, payload, { new: true });

  if (!project) throw  BadRequestError('Project not found');
  return project;
};

const deleteProject = async (id: string) => {
  const project = await ProjectModel.findByIdAndDelete(id);
  if (!project) throw  BadRequestError('Project not found');
  return project;
};

export const projectService = {
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
};
