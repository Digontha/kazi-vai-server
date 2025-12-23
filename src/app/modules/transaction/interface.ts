import { Types } from "mongoose";

export type ITransactionType = "add" | "deduct";
export type ITransactionMethod = "bkash" | "order";

export interface ITransaction {
  userId: Types.ObjectId;
  foodId?: Types.ObjectId[]; 
  amount: number;
  type: ITransactionType;
  method: ITransactionMethod;
  description?: string; 
}