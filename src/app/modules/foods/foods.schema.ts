import { Types } from 'mongoose';
import { z } from 'zod';

const createFoods = z.object({
  body: z.object({
    title: z.string({ required_error: 'Foods title is required' }),

    description: z.string({ required_error: 'Foods description is required' }),

    images: z.array(z.string()).optional(),

    organizationRefId: z
      .string({ required_error: 'organizationRefId ID is required' })
      .refine((v) => Types.ObjectId.isValid(v), { message: 'Invalid ObjectId' })
      .transform((v) => new Types.ObjectId(v)),

    categoryId: z
      .string({ required_error: 'Category ID is required' })
      .refine((v) => Types.ObjectId.isValid(v), { message: 'Invalid ObjectId' })
      .transform((v) => new Types.ObjectId(v)),

    type: z.enum(['single', 'package'], {
      required_error: 'Food type is required',
    }),

    price: z.number({ required_error: 'Price is required' }),

    packageDays: z
      .array(
        z.object({
          dayName: z.string(),
          menu: z.string(),
          dayPrice: z.number(),
        })
      )
      .optional(),

    timeLimit: z
      .object({
        start: z.string(),
        end: z.string(),
      })
      .optional(),

    cancellation: z
      .object({
        allowed: z.boolean(),
        withinHours: z.number().optional(),
      })
      .optional(),

    subscriptionAvailable: z.boolean().optional(),

    subscriptionTypes: z.array(z.string()).optional(),

    discount: z
      .object({
        amount: z.number().optional(),
        end_time: z.string().optional(),
      })
      .optional(),
  }),
});

// Add other schemas here as needed
// export const updateFoods = z.object({...});

export const foodsSchema = {
  createFoods,
  organizationRefId: Types.ObjectId,
  categoryId: Types.ObjectId,

  // updateFoods,
};

// ✅ Type export for mongoose schema
export type IFoods = z.infer<typeof createFoods>['body'];
