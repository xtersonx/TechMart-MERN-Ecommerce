const Order = require('../models/Order');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');

const createOrder = async (userId, items) => {
  if (!items || items.length === 0) {
    throw new ApiError('No order items', 400);
  }

  let totalPrice = 0;

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) {
      throw new ApiError('Product not found', 404);
    }

    if (product.stock < item.quantity) {
      throw new ApiError(
        `Not enough stock for ${product.name}`,
        400
      );
    }

    totalPrice += product.price * item.quantity;

    // reduce stock
    product.stock -= item.quantity;
    await product.save();
  }

  const order = await Order.create({
    user: userId,
    items,
    totalPrice,
  });

  return order;
};

const getUserOrders = async (userId) => {
  return await Order.find({ user: userId })
    .populate('items.product', 'name price');
};

const getAllOrders = async () => {
  return await Order.find()
    .populate('user', 'name email')
    .populate('items.product', 'name price');
};

module.exports = {
  createOrder,
  getUserOrders,
  getAllOrders,
};

