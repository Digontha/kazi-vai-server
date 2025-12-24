// section.model.ts
import { Schema, model, Document } from 'mongoose';

export interface ISection {
  name: string;
  logo: string;
}

const sectionSchema = new Schema<ISection & Document>(
  {
    name: { type: String, required: true },
    logo: { type: String, required: true },
  },
  { timestamps: true }
);

const SectionModel = model<ISection & Document>('Section', sectionSchema);

export default SectionModel;
