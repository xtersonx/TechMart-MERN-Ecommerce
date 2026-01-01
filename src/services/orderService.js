const Order = require('../models/Order');
const Product = require('../models/Product');

const createOrder = async (userId, items) => {
  if (!items || items.length === 0) {
    throw new Error('No order items');
  }

  let totalPrice = 0;

  for (let item of items) {
    const product = await Product.findById(item.product);
    if (!product) throw new Error('Product not found');

    if (product.stock < item.quantity) {
      throw new Error(`Not enough stock for ${product.name}`);
    }

    totalPrice += product.price * item.quantity;

    // reduce stock
    product.stock -= item.quantity;
    await product.save();
  }

  const order = await Order.create({
    user: userId,
    items,
    totalPrice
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
  getAllOrders
};
