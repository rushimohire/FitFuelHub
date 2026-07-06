import { useEffect, useState } from "react";

import axios from "axios";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

const AdminOrdersPage = () => {

    const [orders, setOrders] =
        useState([]);

    const userInfo = JSON.parse(
        localStorage.getItem("userInfo")
    );

    // FETCH ORDERS
    const fetchOrders = async () => {

        try {

            const { data } =
                await axios.get(
                    "http://localhost:5000/api/orders",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${userInfo.token}`,
                        },
                    }
                );

            setOrders(data);

        } catch (error) {

            console.log(error);

            toast.error(
                "Failed to load orders"
            );

        }

    };

    useEffect(() => {

        fetchOrders();

    }, []);

    // UPDATE STATUS
    const updateStatus = async (
        orderId
    ) => {

        try {

            await axios.put(
                `http://localhost:5000/api/orders/${orderId}/deliver`,
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${userInfo.token}`,
                    },
                }
            );

            toast.success(
                "Order Delivered 🚚"
            );

            fetchOrders();

        } catch (error) {

            toast.error(
                "Update failed"
            );

        }

    };

    return (

        <div
            className="min-h-screen
      bg-gradient-to-b
      from-black via-[#111827]
      to-[#0f172a]
      text-white px-4 sm:px-6
      py-28"
        >

            <div className="max-w-7xl mx-auto">

                {/* TITLE */}
                <motion.div

                    initial={{
                        opacity: 0,
                        y: 60,
                    }}

                    animate={{
                        opacity: 1,
                        y: 0,
                    }}

                    transition={{
                        duration: 0.6,
                    }}

                    className="mb-14"
                >

                    <h1
                        className="text-4xl
            sm:text-5xl
            font-extrabold"
                    >

                        Admin

                        <span
                            className="text-green-400"
                        >

                            {" "}
                            Orders

                        </span>

                    </h1>

                    <p
                        className="text-gray-400
            mt-4"
                    >

                        Manage all customer orders

                    </p>

                </motion.div>

                {/* TABLE */}
                <div
                    className="overflow-x-auto
          rounded-3xl
          border border-gray-800"
                >

                    <table
                        className="w-full
            bg-[#111827]"
                    >

                        <thead>

                            <tr
                                className="border-b
                border-gray-800"
                            >

                                <th className="p-5 text-left">
                                    User
                                </th>

                                <th className="p-5 text-left">
                                    Product
                                </th>

                                <th className="p-5 text-left">
                                    Total
                                </th>

                                <th className="p-5 text-left">
                                    Status
                                </th>

                                <th className="p-5 text-left">
                                    Action
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {orders.map((order) => (

                                <tr

                                    key={order._id}

                                    className="border-b
                  border-gray-800
                  hover:bg-[#1e293b]
                  transition"
                                >

                                    {/* USER */}
                                    <td className="p-5">

                                        {order.user?.name}

                                    </td>

                                    {/* PRODUCT */}
                                    <td className="p-5">

                                        {order.orderItems?.[0]
                                            ?.name || "Product"}

                                    </td>

                                    {/* TOTAL */}
                                    <td className="p-5">

                                        ₹{order.totalPrice}

                                    </td>

                                    {/* STATUS */}
                                    <td className="p-5">

                                        {order.isDelivered ? (

                                            <span
                                                className="bg-green-500/20
                        text-green-400
                        px-4 py-2
                        rounded-full
                        text-sm"
                                            >

                                                Delivered

                                            </span>

                                        ) : (

                                            <span
                                                className="bg-yellow-500/20
                        text-yellow-400
                        px-4 py-2
                        rounded-full
                        text-sm"
                                            >

                                                Pending

                                            </span>

                                        )}

                                    </td>

                                    {/* ACTION */}
                                    <td className="p-5">

                                        {!order.isDelivered && (

                                            <button

                                                onClick={() =>
                                                    updateStatus(
                                                        order._id
                                                    )
                                                }

                                                className="bg-gradient-to-r
                        from-green-500
                        to-cyan-500
                        px-5 py-2
                        rounded-xl
                        font-semibold"
                                            >

                                                Mark Delivered

                                            </button>

                                        )}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};

export default AdminOrdersPage;