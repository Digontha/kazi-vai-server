import { ITransaction } from './interface';
import TransactionModel from './transaction.model';
import { BadRequestError } from '@/app/errors/apiError'; // Assuming you have error handling
import UserModel from '../user/user.model'; // Assuming User model path
import mongoose from 'mongoose';


const createTransaction = async (payload: ITransaction) => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();


    const transaction = await TransactionModel.create([payload], { session });
    
    if (!transaction.length) {
      throw  BadRequestError('Failed to create transaction');
    }
    const adjustment = payload.type === 'add' ? payload.amount : -payload.amount;


    const updatedUser = await UserModel.findByIdAndUpdate(
      payload.userId,
      {
        $inc: { walletBalance: adjustment },
        $push: { 
             walletTransactions: {
                amount: payload.amount,
                type: payload.type,
                method: payload.method,
                foodId: payload.foodId,
                createdAt: new Date()
             } 
        }
      },
      { session, new: true }
    );

    if (!updatedUser) {
      throw  BadRequestError('User not found');
    }

    if (updatedUser.walletBalance < 0) {
      throw  BadRequestError('Insufficient wallet balance');
    }

    await session.commitTransaction();
    await session.endSession();

    return transaction[0];

  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    throw error;
  }
};

const getAllTransactions = async (_query: Record<string, unknown>) => {

   const result = await TransactionModel.find().populate('userId', 'name email').sort('-createdAt');
   return result;
};

const getMyTransactions = async (userId: string) => {
  const result = await TransactionModel.find({ userId }).sort('-createdAt');
  return result;
};

// ... previous imports

const deleteTransaction = async (id: string) => {
  const result = await TransactionModel.findByIdAndDelete(id);

  if (!result) {
    throw  BadRequestError('Transaction not found');
  }

  return result;
};

const deleteMultiTransaction = async (ids: string[]) => {
  const result = await TransactionModel.deleteMany({ _id: { $in: ids } });

  if (result.deletedCount === 0) {
    throw  BadRequestError('No transactions were deleted');
  }

  return result;
};

export const transactionService = {
  createTransaction,
  getAllTransactions,
  getMyTransactions,
  deleteTransaction,      
  deleteMultiTransaction, 
};