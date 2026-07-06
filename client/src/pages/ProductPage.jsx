import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import axios from "axios";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

const ProductPage = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  // FETCH PRODUCT
  const fetchProduct = async () => {

    try {

      const { data } = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );

      setProduct(data);

    } catch (error) {

      console.log(error);

      toast.error("Product not found");

    }

  };

  useEffect(() => {

    fetchProduct();

  }, [id]);

  // ADD TO CART
  const addToCartHandler = async () => {

    if (!userInfo) {

      toast.error("Please login first");

      return;

    }

    try {

      await axios.post(
        "http://localhost:5000/api/cart",
        {
          productId: product._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      toast.success("Added To Cart 🛒");

    } catch (error) {

      toast.error("Add To Cart Failed");

    }

  };

  // LOADING
  if (!product) {

    return (

      <div
        className="min-h-screen
        bg-black text-white
        flex items-center justify-center
        text-3xl font-bold"
      >

        Loading...

      </div>

    );

  }

  return (

    <div
      className="min-h-screen
      bg-gradient-to-b
      from-black via-[#111827] to-[#0f172a]
      text-white
      px-4 sm:px-6
      py-28"
    >

      <div
        className="max-w-7xl mx-auto
        grid md:grid-cols-2 gap-12 items-center"
      >

        {/* IMAGE */}
        <motion.div

          initial={{ opacity: 0, x: -80 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.7 }}

        >

          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-3xl
            shadow-2xl shadow-green-500/20
            object-cover"
          />

        </motion.div>

        {/* DETAILS */}
        <motion.div

          initial={{ opacity: 0, x: 80 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.7 }}

        >

          <p className="text-green-400 text-lg sm:text-xl">

            {product.brand}

          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl
            font-extrabold mt-4 leading-tight"
          >

            {product.name}

          </h1>

          <p
            className="text-gray-400
            mt-6 text-base sm:text-lg
            leading-relaxed"
          >

            {product.description}

          </p>

          {/* PRODUCT INFO */}
          <div className="mt-8 space-y-4">

            <h2 className="text-4xl font-bold text-green-400">

              ₹{product.price}

            </h2>

            <p className="text-cyan-400 text-lg">

              Goal : {product.goalType}

            </p>

            <p className="text-gray-300 text-lg">

              Stock : {product.stock}

            </p>

          </div>

          {/* BUTTON */}
          <motion.button

            whileHover={{ scale: 1.05 }}

            whileTap={{ scale: 0.95 }}

            onClick={addToCartHandler}

            className="mt-10
            w-full sm:w-auto
            bg-gradient-to-r
            from-green-500 to-cyan-500
            px-10 py-4
            rounded-2xl
            text-lg sm:text-xl
            font-bold
            shadow-xl shadow-green-500/20"
          >

            Add To Cart

          </motion.button>

        </motion.div>

      </div>

    </div>

  );

};

export default ProductPage;