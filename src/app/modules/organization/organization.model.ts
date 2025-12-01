import { Schema, model, Document } from 'mongoose';
import { IOrganization } from './organization.schema';

const organizationSchema = new Schema<IOrganization & Document>({
  name: { type: String, required: true },
  logo:{ type: String, required: true }
}, { timestamps: true });

const OrganizationModel = model<IOrganization & Document>('Organization', organizationSchema);
export default OrganizationModel;
