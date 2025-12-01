import { Types } from 'mongoose';
import { z } from 'zod';

const orderItem = z.object({
  foodId: z
    .string({ required_error: 'foodId ID is required' })
    .refine((v) => Types.ObjectId.isValid(v), { message: 'Invalid ObjectId' })
    .transform((v) => new Types.ObjectId(v)),
  quantity: z.number({ required_error: 'quantity is required' }),

  selectedDays: z
    .array(
      z.object({
        dayName: z.string(),
        date: z.coerce.date(),
      })
    )
    .optional(),

  date: z.coerce.date().optional(),

  priceAtOrder: z.number({ required_error: 'priceAtOrder is required' }),
});

const subscription = z.object({
  type: z.enum(['none', 'weekly', 'monthly', 'yearly']).default('none'),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
});

const createOrders = z.object({
  body: z.object({
    userId: z
      .string({ required_error: 'userId ID is required' })
      .refine((v) => Types.ObjectId.isValid(v), { message: 'Invalid ObjectId' })
      .transform((v) => new Types.ObjectId(v)),

    items: z.array(orderItem).min(1),

    subscription: subscription.optional(),

    deliveryDate: z.coerce.date().nullable().optional(),

    paymentMethod: z.enum(['wallet', 'bkash'], {
      required_error: 'Payment method is required',
    }),

    paymentStatus: z.enum(['pending', 'paid', 'failed']).default('pending').optional(),

    totalAmount: z.number({ required_error: 'totalAmount is required' }),

    status: z
      .enum(['pending', 'confirmed', 'cooking', 'delivered', 'cancelled'])
      .default('pending')
      .optional(),

    refundStatus: z.enum(['noRefund', 'partial', 'full']).default('noRefund').optional(),

    address: z.string().optional(),
    note: z.string().optional(),
  }),
});

export const ordersSchema = { createOrders };

export type IOrders = z.infer<typeof createOrders>['body'];
