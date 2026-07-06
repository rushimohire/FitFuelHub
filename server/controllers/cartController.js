import Cart from "../models/Cart.js";


// ADD TO CART
export const addToCart = async (req, res) => {
  try {

    const { productId, quantity } = req.body;

    const cartItem = await Cart.create({
      user: req.user._id,
      product: productId,
      quantity,
    });

    res.status(201).json(cartItem);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// GET USER CART
export const getUserCart = async (req, res) => {
  try {

    const cartItems = await Cart.find({
      user: req.user._id,
    }).populate("product");

    res.json(cartItems);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
export const updateCartQuantity = async (req, res) => {

  try {

    const cartItem = await Cart.findById(
      req.params.id
    );

    if (cartItem) {

      cartItem.quantity = req.body.quantity;

      const updatedCart = await cartItem.save();

      res.json(updatedCart);

    } else {

      res.status(404).json({
        message: "Cart item not found",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// REMOVE CART ITEM
export const removeCartItem = async (req, res) => {
  try {

    const cartItem = await Cart.findById(req.params.id);

    if (cartItem) {

      await cartItem.deleteOne();

      res.json({
        message: "Item removed from cart",
      });

    } else {

      res.status(404).json({
        message: "Cart item not found",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
