import { Schema, model, Document } from 'mongoose';
import { ITransaction } from './interface';

const transactionSchema = new Schema<ITransaction & Document>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User', 
      required: true,
    },
    foodId: {
      type: [Schema.Types.ObjectId],
      ref: 'Food', 
      default: [],
    },
    amount: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ['add', 'deduct'],
      required: true,
    },
    method: {
      type: String,
      enum: ['bkash', 'order'],
      required: true,
    },
    description: {
        type: String,
        default: ""
    }
  },
  { timestamps: true }
);

const TransactionModel = model<ITransaction & Document>('Transaction', transactionSchema);
export default TransactionModel;