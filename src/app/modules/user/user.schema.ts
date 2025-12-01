import { z } from 'zod';
import { userConstant } from './user.constant';


const walletTransactionSchema = z.object({
  amount: z.number(),
  type: z.enum(['add', 'deduct']),
  method: z.enum(['bkash', 'order']),
  foodId: z.string().optional(),
  createdAt: z.date().optional(),
});

const pauseHistorySchema = z.object({
  orderId: z.string(),
  pausedAt: z.date(),
  resumedAt: z.date().optional(),
});


const createUser = z.object({
  body: z.object({
    clerkId: z.string({ required_error: 'Clerk ID is required' }),

    firstName: z.string({ required_error: 'firstName is required' }).min(1),
    lastName: z.string({ required_error: 'lastName is required' }).min(1),

    email: z
      .string({ required_error: 'Email is required' })
      .email('Invalid email address'),

    phone: z.string().optional(),

    address: z.string().optional(),

    imageUrl: z.string().url('Invalid URL').optional(),

    role: z
      .nativeEnum(userConstant.USER_ROLES)
      .default(userConstant.USER_ROLES.USER),

    walletBalance: z.number().default(0),

    walletTransactions: z
      .array(walletTransactionSchema)
      .optional()
      .default([]),

    pauseHistory: z
      .array(pauseHistorySchema)
      .optional()
      .default([]),

    lastLogin: z.string().optional(),
  }),
});


const updateUser = z.object({
  body: createUser.shape.body.partial(),
});


const updateUserPermissions = z.object({
  body: z.object({
    email: z
      .string({ required_error: 'Email is required' })
      .email('Invalid email address'),

    newRole: z.nativeEnum(userConstant.USER_ROLES),
  }),
});


const deleteUserFromClerk = z.object({
  body: z.object({
    clerkId: z.string({ required_error: 'Clerk ID is required' }),
  }),
});

export const userSchema = {
  createUser,
  updateUser,
  deleteUserFromClerk,
  updateUserPermissions,
};


export type IUser = z.infer<typeof createUser>['body'];
