import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import API from "../api/productApi";

const FeaturedProducts = () => {

  const navigate = useNavigate();

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const [products, setProducts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [goalFilter, setGoalFilter] =
    useState("All");

  const getProducts = async () => {

    try {

      const { data } =
        await API.get("/");

      setProducts(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    getProducts();

  }, []);

  const addToCartHandler = async (
    productId
  ) => {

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
          productId,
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
        "Failed to add cart"
      );

    }

  };

  const filteredProducts =
    products.filter((product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesGoal =
        goalFilter === "All" ||
        product.goalType ===
          goalFilter;

      return (
        matchesSearch &&
        matchesGoal
      );

    });

  return (

    <section
      id="products"
      className="bg-black py-24 px-4 sm:px-6"
    >

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.div

          initial={{
            opacity: 0,
            y: 80,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.7,
          }}

          viewport={{
            once: true,
          }}

          className="text-center mb-16"
        >

          <h2
            className="text-4xl
            sm:text-5xl
            font-extrabold"
          >

            Featured

            <span
              className="text-green-400"
            >

              {" "}
              Supplements

            </span>

          </h2>

          <p
            className="text-gray-400
            mt-5 text-base sm:text-lg"
          >

            Premium products for
            muscle growth and
            performance.

          </p>

        </motion.div>

        {/* SEARCH + FILTER */}
        <div
          className="flex flex-col
          md:flex-row gap-5
          justify-between mb-12"
        >

          <input
            type="text"
            placeholder="Search supplements..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="bg-[#111827]
            border border-gray-700
            px-5 py-4 rounded-2xl
            outline-none
            w-full md:w-1/2"
          />

          <select

            value={goalFilter}

            onChange={(e) =>
              setGoalFilter(
                e.target.value
              )
            }

            className="bg-[#111827]
            border border-gray-700
            px-5 py-4 rounded-2xl
            outline-none"
          >

            <option value="All">
              All Goals
            </option>

            <option value="Muscle Gain">
              Muscle Gain
            </option>

            <option value="Weight Loss">
              Weight Loss
            </option>

            <option value="Strength">
              Strength
            </option>

          </select>

        </div>

        {/* PRODUCTS */}
        <div
          className="grid
          sm:grid-cols-2
          lg:grid-cols-3
          gap-10"
        >

          {filteredProducts.map(
            (product, index) => (

              <motion.div

                onClick={() =>
                  navigate(
                    `/product/${product._id}`
                  )
                }

                key={product._id}

                initial={{
                  opacity: 0,
                  y: 100,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  duration: 0.6,
                  delay:
                    index * 0.2,
                }}

                viewport={{
                  once: true,
                }}

                whileHover={{
                  scale: 1.03,
                }}

                className="cursor-pointer
                bg-gradient-to-b
                from-[#111827]
                to-[#1e293b]
                rounded-3xl
                overflow-hidden
                border border-gray-800
                shadow-xl
                hover:shadow-green-500/20
                transition duration-500"
              >

                {/* IMAGE */}
                <div className="overflow-hidden">

                  <img
                    src={
                      product.image
                    }
                    alt={
                      product.name
                    }
                    className="w-full
                    h-72 object-cover
                    hover:scale-110
                    transition duration-700"
                  />

                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <div
                    className="flex
                    justify-between
                    items-start gap-3"
                  >

                    <div>

                      <h3
                        className="text-2xl
                        sm:text-3xl
                        font-bold"
                      >

                        {
                          product.name
                        }

                      </h3>

                      <p
                        className="text-green-400
                        mt-2"
                      >

                        {
                          product.brand
                        }

                      </p>

                    </div>

                    <span
                      className="bg-cyan-500/10
                      text-cyan-400
                      text-xs sm:text-sm
                      px-3 py-1
                      rounded-full
                      border border-cyan-500/20"
                    >

                      {
                        product.goalType
                      }

                    </span>

                  </div>

                  <div
                    className="flex
                    items-center
                    justify-between
                    mt-8"
                  >

                    <span
                      className="text-2xl
                      font-bold"
                    >

                      ₹
                      {
                        product.price
                      }

                    </span>

                    <motion.button

                      whileHover={{
                        scale: 1.08,
                      }}

                      whileTap={{
                        scale: 0.95,
                      }}

                      onClick={(e) => {

                        e.stopPropagation();

                        addToCartHandler(
                          product._id
                        );

                      }}

                      className="bg-gradient-to-r
                      from-green-500
                      to-cyan-500
                      px-5 py-2
                      rounded-full
                      font-semibold"
                    >

                      Add To Cart

                    </motion.button>

                  </div>

                </div>

              </motion.div>

            )
          )}

        </div>

      </div>

    </section>

  );
};

export default FeaturedProducts;