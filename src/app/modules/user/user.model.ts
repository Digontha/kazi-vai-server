import { Schema, model, Document, Types } from 'mongoose';
import { IUser } from './user.schema';
import { userConstant } from './user.constant';

const userSchema = new Schema<IUser & Document>(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    firstName: {
      type: String,
      trim: true,
    },

    lastName: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    imageUrl: {
      type: String,
    },

    role: {
      type: String,
      enum: Object.values(userConstant.USER_ROLES),
      default: userConstant.USER_ROLES.USER,
    },

    // ✅ Wallet System
    walletBalance: {
      type: Number,
      default: 0,
    },

    walletTransactions: [
      {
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

        foodIds: {
          type: [Types.ObjectId],
          ref: 'Food',
          default: [],
        },

        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // ✅ Pause history
    pauseHistory: [
      {
        orderId: {
          type: Types.ObjectId,
          ref: 'Order',
          required: true,
        },
        pausedAt: {
          type: Date,
          required: true,
        },
        resumedAt: {
          type: Date,
        },
      },
    ],

    lastLogin: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const UserModel = model<IUser & Document>('User', userSchema);
export default UserModel;
