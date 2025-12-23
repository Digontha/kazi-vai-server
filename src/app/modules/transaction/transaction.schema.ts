import { z } from 'zod';


const createTransaction = z.object({
  body: z.object({
    userId: z.string().optional(), 
    foodId: z.string().optional().nullable(),
    amount: z.number({ required_error: 'Amount is required' }).min(1, 'Amount must be greater than 0'),
    type: z.enum(['add', 'deduct'], { required_error: 'Transaction type is required' }),
    method: z.enum(['bkash', 'order'], { required_error: 'Payment method is required' }),
    description: z.string().optional(),
  }),
});

export const transactionValidation = {
  createTransaction,
};