import { Schema, model, Document } from 'mongoose';
import { IOrders } from './orders.schema';

const orderItemSchema = new Schema(
  {
    foodId: { type: Schema.Types.ObjectId, ref: 'Foods', required: true },
    quantity: { type: Number, required: true },

    // For PACKAGE items
    selectedDays: [
      {
        dayName: { type: String }, // "Saturday"
        date: { type: Date }, // actual delivery date
      },
    ],

    // For SINGLE food
    date: { type: Date },

    priceAtOrder: { type: Number, required: true },
  },
  { _id: false }
);

const subscriptionSchema = new Schema(
  {
    type: {
      type: String,
      enum: ['none', 'weekly', 'monthly', 'yearly'],
      default: 'none',
    },
    startDate: { type: Date },
    endDate: { type: Date },
  },
  { _id: false }
);

const ordersSchema = new Schema<IOrders & Document>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },

    items: {
      type: [orderItemSchema],
      required: true,
    },

    subscription: subscriptionSchema,

    deliveryDate: {
      type: Date,
      default: null,
    },

    paymentMethod: {
      type: String,
      enum: ['wallet', 'bkash'],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending',
    },

    totalAmount: { type: Number, required: true },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cooking', 'delivered', 'cancelled'],
      default: 'pending',
    },

    refundStatus: {
      type: String,
      enum: ['noRefund', 'partial', 'full'],
      default: 'noRefund',
    },

    address: { type: String },
    note: { type: String },
  },
  { timestamps: true }
);

const OrdersModel = model<IOrders & Document>('Orders', ordersSchema);

export default OrdersModel;
