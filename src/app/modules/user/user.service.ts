
import AppError from '@/app/errors/handlers/AppError';
import { StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';
import AdminModel from './user.model';

const loginAdmin = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const admin = await AdminModel.findOne({ email }).select('+password');

  if (!admin) {
    throw new AppError('Admin not found', StatusCodes.NOT_FOUND);
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw new AppError('Invalid credentials', StatusCodes.UNAUTHORIZED);
  }

  const jwtSecret = process.env.JWT_SECRET as string;
  if (!jwtSecret) throw new Error('JWT_SECRET not configured');

  const token = jwt.sign(
    { userId: admin._id, email: admin.email, role: 'admin' },
    jwtSecret,
    { expiresIn: '7d' }
  );

  const adminData = admin.toObject();
  const { password: _, ...adminWithoutPassword } = adminData;

  return {
    token,
    user: adminWithoutPassword,
  };
};

const createAdmin = async (payload: any) => {
  const exists = await AdminModel.findOne({ email: payload.email });

  if (exists)
    throw new AppError('Admin already exists', StatusCodes.CONFLICT);

  payload.role = 'admin';

  const created = await AdminModel.create(payload);
  return created;
};

export const authService = {
  loginAdmin,
  createAdmin,
};
