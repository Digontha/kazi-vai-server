import { IOrders } from './orders.schema';
import OrdersModel from './orders.model';

import { Types } from 'mongoose';
import { BadRequestError } from '@/app/errors/apiError';
import UserModel from '../user/user.model';
import FoodsModel from '../foods/foods.model';

/**
 * Helpers
 */
const addDays = (d: Date, days: number) => {
  const dt = new Date(d);
  dt.setDate(dt.getDate() + days);
  return dt;
};

const addMonths = (d: Date, months: number) => {
  const dt = new Date(d);
  dt.setMonth(dt.getMonth() + months);
  return dt;
};

const addYears = (d: Date, years: number) => {
  const dt = new Date(d);
  dt.setFullYear(dt.getFullYear() + years);
  return dt;
};

const computeSubscriptionEndDate = (type: string | undefined, start?: Date | undefined) => {
  if (!type || type === 'none' || !start) return undefined;
  switch (type) {
    case 'weekly':
      return addDays(start, 7);
    case 'monthly':
      return addMonths(start, 1);
    case 'yearly':
      return addYears(start, 1);
    default:
      return undefined;
  }
};

const ensureObjectId = (id: string | Types.ObjectId) =>
  typeof id === 'string' ? new Types.ObjectId(id) : id;

/**
 * Calculate priceAtOrder for an item
 * - for package: sum matched packageDays dayPrice using selectedDays[].dayName
 * - for single: use food.price * quantity
 */
const calcItemPrice = (foodDoc: any, item: any) => {
  if (!foodDoc) throw BadRequestError('Food not found while calculating price');

  if (foodDoc.type === 'package') {
    // selectedDays must be provided
    if (!item.selectedDays || !Array.isArray(item.selectedDays) || item.selectedDays.length === 0) {
      throw BadRequestError('selectedDays is required for package food items');
    }

    // For each selectedDay look up dayPrice in foodDoc.packageDays by dayName
    let sum = 0;
    for (const sd of item.selectedDays) {
      const matched = (foodDoc.packageDays || []).find(
        (pd: any) => pd.dayName?.toString().toLowerCase() === sd.dayName?.toString().toLowerCase()
      );
      if (!matched) {
        // fallback: if packageDays doesn't match, throw
        throw BadRequestError(`Selected day "${sd.dayName}" not available in package`);
      }
      sum += Number(matched.dayPrice || 0);
    }
    return sum * (item.quantity || 1);
  } else {
    // single food
    if (!item.date) {
      throw BadRequestError('date is required for single food items');
    }
    return Number(foodDoc.price || 0) * (item.quantity || 1);
  }
};

/**
 * Create Orders
 */
const createOrders = async (payload: IOrders) => {
  // Basic validation
  if (!payload.userId) throw BadRequestError('userId is required');
  if (!payload.items || !Array.isArray(payload.items) || payload.items.length === 0) {
    throw BadRequestError('items are required');
  }

  // Ensure user exists
  const user = await UserModel.findById(payload.userId);
  if (!user) throw BadRequestError('User not found');

  // Prepare items: fetch each food, calculate priceAtOrder and validate package/single requirements
  const preparedItems = [];
  let totalAmount = 0;

  for (const it of payload.items) {
    const foodId = ensureObjectId(it.foodId);
    const foodDoc = await FoodsModel.findById(foodId);
    if (!foodDoc) throw BadRequestError(`Food not found for id ${it.foodId}`);

    // calc priceAtOrder
    const priceAtOrder = calcItemPrice(foodDoc, it);

    preparedItems.push({
      foodId: foodDoc._id,
      quantity: it.quantity || 1,
      selectedDays: it.selectedDays || [],
      date: it.date || null,
      priceAtOrder,
    });

    totalAmount += priceAtOrder;
  }

  // Subscription endDate auto-calc if subscription.startDate provided
  let subscription = payload.subscription || { type: 'none' };
  if (subscription && subscription.type && subscription.type !== 'none' && subscription.startDate) {
    subscription.endDate = computeSubscriptionEndDate(subscription.type, subscription.startDate as Date);
  }

  // Build order document
  const orderPayload: any = {
    userId: payload.userId,
    items: preparedItems,
    subscription,
    deliveryDate: payload.deliveryDate ?? null,
    paymentMethod: payload.paymentMethod,
    paymentStatus: payload.paymentStatus ?? 'pending',
    totalAmount,
    status: payload.status ?? 'pending',
    refundStatus: payload.refundStatus ?? 'noRefund',
    address: payload.address,
    note: payload.note,
  };

  // If paymentMethod is wallet, try to deduct immediately
  if (orderPayload.paymentMethod === 'wallet') {
    const userBalance = user.walletBalance ?? 0;
    if (userBalance < totalAmount) {
      throw BadRequestError('Insufficient wallet balance');
    }

    // Deduct wallet
    user.walletBalance = userBalance - totalAmount;

    // Add wallet transaction
    user.walletTransactions = user.walletTransactions || [];
    user.walletTransactions.push({
      amount: totalAmount,
      type: 'deduct',
      method: 'order',
      foodId: undefined,
      createdAt: new Date(),
    });

    await user.save();

    orderPayload.paymentStatus = 'paid';
  }

  const created = await OrdersModel.create(orderPayload);

  // Return created order populated minimally
  const populated = await OrdersModel.findById(created._id).populate([
    { path: 'userId', select: 'firstName lastName email' },
    { path: 'items.foodId', select: 'title price' },
  ]);

  return populated;
};

/**
 * GET single
 */
const getOrderById = async (id: string, selectedField?: string | null) => {
  const query = selectedField ? OrdersModel.findById(id).select(selectedField) : OrdersModel.findById(id);

  const order = await query
    .populate({ path: 'userId', select: 'firstName lastName email' })
    .populate({ path: 'items.foodId', select: 'title price' });

  if (!order) throw BadRequestError('Order not found');
  return order;
};

/**
 * UPDATE order
 * - If items provided, re-calc prices & total
 * - If paymentMethod changed to wallet & unpaid, attempt deduction
 * - Allow partial updates to status, paymentStatus, refundStatus, address, note, deliveryDate
 */
const updateOrder = async (id: string, payload: Partial<IOrders>) => {
  const order = await OrdersModel.findById(id);
  if (!order) throw BadRequestError('Order not found');

  // If items updated — re-calc
  if (payload.items && Array.isArray(payload.items) && payload.items.length > 0) {
    let totalAmount = 0;
    const newItems: any[] = [];
    for (const it of payload.items as any[]) {
      const foodDoc = await FoodsModel.findById(it.foodId);
      if (!foodDoc) throw BadRequestError(`Food not found for id ${it.foodId}`);
      const priceAtOrder = calcItemPrice(foodDoc, it);
      newItems.push({
        foodId: foodDoc._id,
        quantity: it.quantity || 1,
        selectedDays: it.selectedDays || [],
        date: it.date || null,
        priceAtOrder,
      });
      totalAmount += priceAtOrder;
    }
    order.items = newItems;
    order.totalAmount = totalAmount;
  }

  // Update subscription if provided
  if (payload.subscription) {
    order.subscription = payload.subscription as any;
    if (order?.subscription?.type !== 'none' && order?.subscription?.startDate) {
      order.subscription.endDate = computeSubscriptionEndDate(order.subscription.type, order.subscription.startDate);
    }
  }

  // If paymentMethod changed to wallet and order is unpaid => try deduct
  if (payload.paymentMethod && payload.paymentMethod === 'wallet' && order.paymentStatus !== 'paid') {
    const user = await UserModel.findById(order.userId);
    if (!user) throw BadRequestError('User not found for wallet payment');

    if ((user.walletBalance ?? 0) < order.totalAmount) {
      throw BadRequestError('Insufficient wallet balance for payment');
    }

    user.walletBalance = (user.walletBalance ?? 0) - order.totalAmount;
    user.walletTransactions = user.walletTransactions || [];
    user.walletTransactions.push({
      amount: order.totalAmount,
      type: 'deduct',
      method: 'order',
      foodId: undefined,
      createdAt: new Date(),
    });
    await user.save();

    order.paymentMethod = 'wallet';
    order.paymentStatus = 'paid';
  }

  // Update other top-level fields
  const updatable = ['status', 'paymentStatus', 'refundStatus', 'deliveryDate', 'address', 'note'];
  updatable.forEach((k) => {
    if ((payload as any)[k] !== undefined) {
      (order as any)[k] = (payload as any)[k];
    }
  });

  await order.save();

  const populated = await OrdersModel.findById(order._id).populate([
    { path: 'userId', select: 'firstName lastName email' },
    { path: 'items.foodId', select: 'title price' },
  ]);

  return populated;
};

/**
 * DELETE order
 * - If paid by wallet, refund the user (simple full refund)
 */
const deleteOrder = async (id: string) => {
  const order = await OrdersModel.findById(id);
  if (!order) throw BadRequestError('Order not found');

  // Refund wallet if needed (simple behavior: only full refund)
  if (order.paymentMethod === 'wallet' && order.paymentStatus === 'paid' && order.totalAmount > 0) {
    const user = await UserModel.findById(order.userId);
    if (user) {
      user.walletBalance = (user.walletBalance ?? 0) + order.totalAmount;
      user.walletTransactions = user.walletTransactions || [];
      user.walletTransactions.push({
        amount: order.totalAmount,
        type: 'add',
        method: 'order',
        foodId: undefined,
        createdAt: new Date(),
      });
      await user.save();
    }
  }

  const removed = await OrdersModel.findByIdAndDelete(id);

  // return minimal-populated removed doc for consistency
  if (!removed) throw BadRequestError('Order not found');
  const populated = await OrdersModel.findById(removed._id).populate([
    { path: 'userId', select: 'firstName lastName email' },
    { path: 'items.foodId', select: 'title price' },
  ]);

  // if findById returns null (because deleted) return the removed doc raw
  return populated || removed;
};

export const ordersService = {
  createOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
