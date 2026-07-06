import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

// ADMIN STATS
export const getAdminStats = async (
  req,
  res
) => {

  try {

    const users =
      await User.countDocuments();

    const products =
      await Product.countDocuments();

    const orders =
      await Order.countDocuments();

    const ordersData =
      await Order.find();

    const revenue =
      ordersData.reduce(
        (acc, item) =>
          acc + item.totalPrice,
        0
      );

    res.json({
      users,
      products,
      orders,
      revenue,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// GET ALL USERS
export const getAllUsers = async (
  req,
  res
) => {

  try {

    const users = await User.find({})
      .select("-password");

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};