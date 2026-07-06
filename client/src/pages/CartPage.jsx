import { useEffect, useState } from "react";

import axios from "axios";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

const CartPage = () => {

  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const fetchCart = async () => {

    try {

      const { data } = await axios.get(
        "http://localhost:5000/api/cart",
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setCartItems(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchCart();

  }, []);

  const removeHandler = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/cart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      toast.success("Item Removed");

      fetchCart();

    } catch (error) {

      toast.error("Remove failed");

    }

  };

  const updateQuantity = async (
    id,
    quantity
  ) => {

    if (quantity < 1) return;

    try {

      await axios.put(
        `http://localhost:5000/api/cart/${id}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      fetchCart();

    } catch (error) {

      toast.error("Quantity update failed");

    }

  };

  const totalPrice = cartItems.reduce(
    (acc, item) =>
      acc + (item.product?.price || 0) * item.quantity,
    0
  );

  return (

    <div
      className="min-h-screen
      bg-gradient-to-b
      from-black via-[#111827] to-[#0f172a]
      text-white px-6 py-28"
    >

      <div className="max-w-6xl mx-auto">

        <motion.h1

          initial={{ opacity: 0, y: 60 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.7 }}

          className="text-6xl font-extrabold mb-16"
        >

          Your
          <span className="text-green-400">
            {" "}Cart
          </span>

        </motion.h1>

        {cartItems.length === 0 ? (

          <div
            className="bg-[#111827]
            border border-gray-800
            rounded-3xl p-12 text-center"
          >

            <h2 className="text-3xl font-bold">
              Cart Is Empty 🛒
            </h2>

          </div>

        ) : (

          <div className="grid lg:grid-cols-3 gap-10">

            {/* CART ITEMS */}
            <div className="lg:col-span-2 space-y-8">

              {cartItems.map((item) => (

                <motion.div

                  key={item._id}

                  initial={{ opacity: 0, x: -80 }}

                  animate={{ opacity: 1, x: 0 }}

                  className="bg-[#111827]
                  border border-gray-800
                  rounded-3xl p-6
                  flex items-center gap-6"
                >

                  <img
                    src={item.product?.image}
                    alt={item.product?.name}
                    className="w-32 h-32 object-cover rounded-2xl"
                  />

                  <div className="flex-1">

                    <h2 className="text-3xl font-bold">
                      {item.product?.name}
                    </h2>

                    <p className="text-green-400 mt-2">
                      ₹{item.product?.price}
                    </p>

                    {/* QUANTITY */}
                    <div className="mt-4">

                      <div className="flex items-center gap-4">

                        <button

                          onClick={() =>
                            updateQuantity(
                              item._id,
                              item.quantity - 1
                            )
                          }

                          className="bg-red-500
                          w-10 h-10 rounded-full
                          text-xl font-bold"
                        >

                          -

                        </button>

                        <span className="text-xl font-bold">
                          {item.quantity}
                        </span>

                        <button

                          onClick={() =>
                            updateQuantity(
                              item._id,
                              item.quantity + 1
                            )
                          }

                          className="bg-green-500
                          w-10 h-10 rounded-full
                          text-xl font-bold"
                        >

                          +

                        </button>

                      </div>

                    </div>

                  </div>

                  <button

                    onClick={() =>
                      removeHandler(item._id)
                    }

                    className="bg-red-500
                    px-5 py-3 rounded-xl"
                  >

                    Remove

                  </button>

                </motion.div>

              ))}

            </div>

            {/* SUMMARY */}
            <motion.div

              initial={{ opacity: 0, x: 80 }}

              animate={{ opacity: 1, x: 0 }}

              className="bg-[#111827]
              border border-gray-800
              rounded-3xl p-8 h-fit"
            >

              <h2 className="text-4xl font-bold mb-8">

                Order
                <span className="text-cyan-400">
                  {" "}Summary
                </span>

              </h2>

              <div className="space-y-5 text-lg">

                <div className="flex justify-between">

                  <span>Total Items</span>

                  <span>
                    {cartItems.length}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>Total Price</span>

                  <span className="text-green-400 font-bold">
                    ₹{totalPrice}
                  </span>

                </div>

              </div>

              <button

                onClick={() => navigate("/checkout")}

                className="w-full mt-10
                bg-gradient-to-r
                from-green-500 to-cyan-500
                py-4 rounded-2xl
                text-xl font-bold"
              >

                Proceed To Checkout

              </button>

            </motion.div>

          </div>

        )}

      </div>

    </div>
  );
};

export default CartPage;