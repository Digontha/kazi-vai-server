import catchAsync from '@/utils/catchAsync';
import { ordersService } from './orders.service';
import { sendSuccessResponse } from '@/utils/response';
import { StatusCodes } from 'http-status-codes';
import { parseField, parseFields } from '@/utils/parseFields';
import OrdersModel from './orders.model';
import { qb } from '@/app/libs/qb';

// CREATE
export const createOrdersHandler = catchAsync(async (req, res) => {
  const data = await ordersService.createOrders(req.body);
  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Order created successfully',
    data,
  });
});

// GET ALL
export const getOrdersHandler = catchAsync(async (req, res) => {
  const selectedFields = parseFields(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const { meta, data } = await qb(OrdersModel)
    .select(selectedFields)
    .search(req.query.search, ['address', 'note'])
    .filter({
      userId: req.query.userId,
      status: req.query.status,
      paymentStatus: req.query.paymentStatus,
    })
    .populate([
      {
        path: 'userId',
        select: 'firstName lastName email',
      },
      {
        path: 'items.foodId',
        select: 'title price',
      },
    ])
    .paginate({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
    })
    .sort('-createdAt')
    .exec();

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Orders retrieved successfully',
    data: { data, meta },
  });
});

// GET SINGLE
export const getOrderByIdHandler = catchAsync(async (req, res) => {
  const selectedField = parseField(
    req.query.fields as string | undefined,
    req.query.ignoreFields as string | undefined
  );

  const order = selectedField
    ? await ordersService.getOrderById(req.params.id, selectedField)
    : await ordersService.getOrderById(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Order fetched successfully',
    data: order,
  });
});

// UPDATE
export const updateOrderHandler = catchAsync(async (req, res) => {
  // const selectedField = parseField(
  //   req.query.fields as string | undefined,
  //   req.query.ignoreFields as string | undefined
  // );

  const order = await ordersService.updateOrder(
    req.params.id,
    req.body,
    // selectedField
  );

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Order updated successfully',
    data: order,
  });
});

// DELETE
export const deleteOrderHandler = catchAsync(async (req, res) => {
  const order = await ordersService.deleteOrder(req.params.id);

  sendSuccessResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Order deleted successfully',
    data: order,
  });
});

export const ordersController = {
  createOrdersHandler,
  getOrdersHandler,
  getOrderByIdHandler,
  updateOrderHandler,
  deleteOrderHandler,
};
