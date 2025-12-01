import { Schema, model, Document } from "mongoose";
import { IFoods } from "./foods.schema";

const packageDaySchema = new Schema(
  {
    dayName: { type: String },
    menu: { type: String },
    dayPrice: { type: Number },
  },
  { _id: false }
);

const foodsSchema = new Schema<IFoods & Document>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    images: {
      type: [String],
      default: [],
    },

    organizationRefId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    type: {
      type: String,
      enum: ["single", "package"],
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    packageDays: {
      type: [packageDaySchema],
      default: [],
    },

    timeLimit: {
      start: { type: String },
      end: { type: String },
    },

    cancellation: {
      allowed: { type: Boolean, default: false },
      withinHours: { type: Number },
    },

    subscriptionAvailable: {
      type: Boolean,
      default: false,
    },

    subscriptionTypes: {
      type: [String],
      default: [],
    },

    discount: {
      amount: { type: Number, default: 0 },
      end_time: { type: String },
    },
  },
  { timestamps: true }
);

const FoodsModel = model<IFoods & Document>("Foods", foodsSchema);
export default FoodsModel;
