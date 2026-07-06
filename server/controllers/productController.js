import Product from "../models/Product.js";


// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// GET SINGLE PRODUCT
export const getProductById = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({
        message: "Product not found",
      });
    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {

    const {
      name,
      brand,
      category,
      description,
      image,
      price,
      stock,
      goalType,
    } = req.body;

    const product = new Product({
      name,
      brand,
      category,
      description,
      image,
      price,
      stock,
      goalType,
    });

    const createdProduct = await product.save();

    res.status(201).json(createdProduct);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
export const updateProduct = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (product) {

      product.name = req.body.name || product.name;
      product.brand = req.body.brand || product.brand;
      product.category = req.body.category || product.category;
      product.description = req.body.description || product.description;
      product.image = req.body.image || product.image;
      product.price = req.body.price || product.price;
      product.stock = req.body.stock || product.stock;
      product.goalType = req.body.goalType || product.goalType;

      const updatedProduct = await product.save();

      res.json(updatedProduct);

    } else {

      res.status(404).json({
        message: "Product not found",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
export const deleteProduct = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (product) {

      await product.deleteOne();

      res.json({
        message: "Product removed",
      });

    } else {

      res.status(404).json({
        message: "Product not found",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};