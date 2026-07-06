import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

const ProductDetailsPage = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] =
    useState(null);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const fetchProduct = async () => {

    try {

      const { data } = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );

      setProduct(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProduct();

  }, [id]);

  const addToCartHandler = async () => {

    if (!userInfo) {

      toast.error(
        "Please login first"
      );

      navigate("/login");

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
            Authorization:
              `Bearer ${userInfo.token}`,
          },
        }
      );

      toast.success(
        "Added To Cart 🛒"
      );

    } catch (error) {

      toast.error(
        "Add to cart failed"
      );

    }

  };

  if (!product) {

    return (

      <div
        className="min-h-screen
        bg-black
        flex items-center
        justify-center"
      >

        <h1
          className="text-white
          text-3xl font-bold"
        >

          Loading...

        </h1>

      </div>

    );

  }

  return (

    <div
      className="min-h-screen
      bg-gradient-to-b
      from-black via-[#111827]
      to-[#0f172a]
      text-white
      px-4 sm:px-6
      py-28 overflow-hidden"
    >

      <div
        className="max-w-7xl
        mx-auto
        grid lg:grid-cols-2
        gap-14 items-center"
      >

        {/* IMAGE SECTION */}
        <motion.div

          initial={{
            opacity: 0,
            x: -80,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            duration: 0.7,
          }}

          className="relative
          flex justify-center"
        >

          {/* GLOW */}
          <div
            className="absolute
            w-72 h-72
            bg-green-500/20
            blur-[120px]
            rounded-full"
          />

          <img
            src={product.image}
            alt={product.name}
            className="relative z-10
            w-full max-w-lg
            rounded-[2rem]
            object-cover
            shadow-2xl
            shadow-green-500/20
            border border-white/10"
          />

        </motion.div>

        {/* DETAILS */}
        <motion.div

          initial={{
            opacity: 0,
            x: 80,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            duration: 0.7,
          }}
        >

          {/* BRAND */}
          <div
            className="inline-block
            bg-green-500/10
            border border-green-500/30
            px-4 py-2 rounded-full"
          >

            <p
              className="text-green-400
              font-semibold"
            >

              {product.brand}

            </p>

          </div>

          {/* TITLE */}
          <h1
            className="text-4xl sm:text-5xl
            lg:text-6xl
            font-extrabold
            mt-6 leading-tight"
          >

            {product.name}

          </h1>

          {/* DESCRIPTION */}
          <p
            className="text-gray-400
            mt-8 text-base sm:text-lg
            leading-relaxed"
          >

            {product.description}

          </p>

          {/* PRODUCT INFO */}
          <div
            className="mt-10
            space-y-5"
          >

            <div
              className="flex items-center
              gap-4"
            >

              <span
                className="text-4xl
                font-extrabold
                text-cyan-400"
              >

                ₹{product.price}

              </span>

            </div>

            <div
              className="flex flex-wrap
              gap-4"
            >

              <div
                className="bg-[#111827]
                border border-cyan-500/20
                px-5 py-3 rounded-2xl"
              >

                <p className="text-gray-400">
                  Goal
                </p>

                <h2
                  className="text-cyan-400
                  font-bold mt-1"
                >

                  {product.goalType}

                </h2>

              </div>

              <div
                className="bg-[#111827]
                border border-green-500/20
                px-5 py-3 rounded-2xl"
              >

                <p className="text-gray-400">
                  Stock
                </p>

                <h2
                  className="text-green-400
                  font-bold mt-1"
                >

                  {product.stock}

                </h2>

              </div>

            </div>

          </div>

          {/* BUTTONS */}
          <div
            className="flex flex-col
            sm:flex-row gap-5
            mt-12"
          >

            <motion.button

              whileHover={{
                scale: 1.05,
              }}

              whileTap={{
                scale: 0.95,
              }}

              onClick={
                addToCartHandler
              }

              className="bg-gradient-to-r
              from-green-500
              to-cyan-500
              px-10 py-4
              rounded-2xl
              text-lg sm:text-xl
              font-bold
              shadow-xl
              shadow-green-500/20"
            >

              Add To Cart

            </motion.button>

            <motion.button

              whileHover={{
                scale: 1.05,
              }}

              whileTap={{
                scale: 0.95,
              }}

              onClick={() =>
                navigate("/cart")
              }

              className="border
              border-gray-600
              bg-white/5
              backdrop-blur-lg
              px-10 py-4
              rounded-2xl
              text-lg sm:text-xl
              font-bold"
            >

              Go To Cart

            </motion.button>

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default ProductDetailsPage;