import { Schema, model, Document } from 'mongoose';
import { ICategory } from './category.schema';

const categorySchema = new Schema<ICategory & Document>(
  {
    name: { type: String, required: true,unique:true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

const CategoryModel = model<ICategory & Document>('Category', categorySchema);
export default CategoryModel;
