import { Schema, model, Document } from 'mongoose';
import { IProject } from './project.schema';

const projectSchema = new Schema<IProject & Document>(
  {
    projectName: { type: String, required: true },
    client: { type: String, required: true },
    requirements: { type: String, required: true },
    liveLink: { type: String },
    image: { type: String },
  },
  { timestamps: true }
);

const ProjectModel = model<IProject & Document>('Project', projectSchema);
export default ProjectModel;
