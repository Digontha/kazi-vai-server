import catchAsync from '@/utils/catchAsync';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { authService } from './user.service';

const loginAdminHandler = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const result = await authService.loginAdmin({ email, password });

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Admin logged in successfully',
    data: result,
  });
});

const createAdminHandler = catchAsync(async (req, res) => {
  const result = await authService.createAdmin(req.body);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.CREATED,
    message: 'Admin created successfully',
    data: result,
  });
});

export const authController = {
  loginAdminHandler,
  createAdminHandler,
};
