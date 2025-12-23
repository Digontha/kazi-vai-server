import catchAsync from '@/utils/catchAsync';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { transactionService } from './transaction.service';
import { parseFields } from '@/utils/parseFields'; 
import { qb } from '@/app/libs/qb'; // Assuming you use this
import TransactionModel from './transaction.model';

export const createTransactionHandler = catchAsync(async (req, res) => {
  // If user is logged in, attach their ID to the body (if not already passed)
  // const userId = req.user.id; 
  // req.body.userId = userId;

  const result = await transactionService.createTransaction(req.body);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.CREATED,
    message: 'Transaction completed successfully',
    data: result,
  });
});

export const getAllTransactionsHandler = catchAsync(async (req, res) => {
  // 1. Create a copy of query params to use for filtering
  const queryObj = { ...req.query };
  
  // 2. Define fields that should NOT be used for filtering data
  const excludeFields = ['search', 'sort', 'limit', 'page', 'fields', 'ignoreFields'];
  
  // 3. Remove these fields from the query object
  excludeFields.forEach((el) => delete queryObj[el]);

  const selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined,
    []
  );

  // 4. Pass the cleaned 'queryObj' to .filter() instead of req.query
  const { meta, data } = await qb(TransactionModel)
    .select(selectedFields)
    .search(req.query.search, ['method', 'type', 'description']) // Added description just in case
    .filter(queryObj)
    // .sort()
    .paginate({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
    })
    .populate({ path: 'userId', select: 'name email phone' }) 
    .exec();

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'All transactions fetched successfully',
    data: { data, meta },
  });
});

export const getMyTransactionsHandler = catchAsync(async (req, res) => {
  const userId = req.user.id; // Assuming auth middleware adds user to req
  const result = await transactionService.getMyTransactions(userId);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'My transactions fetched successfully',
    data: result,
  });
});



export const deleteTransactionHandler = catchAsync(async (req, res) => {
  const result = await transactionService.deleteTransaction(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Transaction deleted successfully',
    data: result,
  });
});

export const deleteMultiTransactionHandler = catchAsync(async (req, res) => {
  const result = await transactionService.deleteMultiTransaction(req.body.ids);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Selected transactions deleted successfully',
    data: result,
  });
});

export const transactionController = {
  createTransactionHandler,
  getAllTransactionsHandler,
  getMyTransactionsHandler,
  deleteTransactionHandler,      
  deleteMultiTransactionHandler, 
};