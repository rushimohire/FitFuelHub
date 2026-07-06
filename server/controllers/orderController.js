import Order from "../models/Order.js";


// PLACE ORDER
export const placeOrder = async (req, res) => {

  try {

    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
    } = req.body;

    const order = new Order({

      user: req.user._id,

      orderItems,

      shippingAddress,

      paymentMethod,

      totalPrice,

    });

    const createdOrder =
      await order.save();

    res.status(201).json(
      createdOrder
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// GET MY ORDERS
export const getMyOrders = async (
  req,
  res
) => {

  try {

    const orders = await Order.find({
      user: req.user._id,
    });

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// GET ALL ORDERS (ADMIN)
export const getAllOrders = async (
  req,
  res
) => {

  try {

    const orders = await Order.find({})
      .populate("user", "name email");

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// MARK ORDER DELIVERED
export const markOrderDelivered =
  async (req, res) => {

    try {

      const order =
        await Order.findById(
          req.params.id
        );

      if (order) {

        order.isDelivered = true;

        order.deliveredAt =
          Date.now();

        const updatedOrder =
          await order.save();

        res.json(updatedOrder);

      } else {

        res.status(404).json({
          message:
            "Order not found",
        });

      }

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  };