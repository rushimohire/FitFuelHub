import { useEffect, useState } from "react";

import axios from "axios";

import { motion } from "framer-motion";

const MyOrdersPage = () => {

  const [orders, setOrders] = useState([]);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const fetchOrders = async () => {

    try {

      const { data } = await axios.get(
        "http://localhost:5000/api/orders/myorders",
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setOrders(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchOrders();

  }, []);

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

          My
          <span className="text-green-400">
            {" "}Orders
          </span>

        </motion.h1>

        {orders.length === 0 ? (

          <div
            className="bg-[#111827]
            border border-gray-800
            rounded-3xl p-12 text-center"
          >

            <h2 className="text-3xl font-bold">
              No Orders Yet 📦
            </h2>

          </div>

        ) : (

          <div className="space-y-10">

            {orders.map((order) => (

              <motion.div

                key={order._id}

                initial={{ opacity: 0, y: 60 }}

                animate={{ opacity: 1, y: 0 }}

                className="bg-[#111827]
                border border-gray-800
                rounded-3xl p-8"
              >

                <div
                  className="flex flex-col md:flex-row
                  md:items-center
                  md:justify-between
                  gap-6"
                >

                  <div>

                    <h2 className="text-3xl font-bold">
                      Order ID
                    </h2>

                    <p className="text-gray-400 mt-2">
                      {order._id}
                    </p>

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold">
                      Total
                    </h2>

                    <p className="text-green-400 mt-2">
                      ₹{order.totalPrice}
                    </p>

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold">
                      Status
                    </h2>

                    <p
                      className={`mt-2 font-semibold ${
                        order.isDelivered
                          ? "text-green-400"
                          : "text-yellow-400"
                      }`}
                    >

                      {order.isDelivered
                        ? "Delivered"
                        : "Processing"}

                    </p>

                  </div>

                </div>

                {/* PRODUCTS */}
                <div className="mt-10 space-y-6">

                  {order.orderItems.map((item) => (

                    <div
                      key={item._id}
                      className="flex items-center gap-6
                      border-t border-gray-800 pt-6"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-2xl"
                      />

                      <div>

                        <h3 className="text-2xl font-bold">
                          {item.name}
                        </h3>

                        <p className="text-gray-400 mt-2">
                          Quantity: {item.quantity}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default MyOrdersPage;