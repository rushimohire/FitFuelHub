import { useState } from "react";

import axios from "axios";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {

    const navigate = useNavigate();

    const userInfo = JSON.parse(
        localStorage.getItem("userInfo")
    );

    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [postalCode, setPostalCode] = useState("");

    const placeOrderHandler = async (e) => {

        e.preventDefault();

        try {

            // GET CART
            const { data: cartItems } = await axios.get(
                "http://localhost:5000/api/cart",
                {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                }
            );

            const orderItems = cartItems.map((item) => ({
                product: item.product._id,
                name: item.product.name,
                quantity: item.quantity,
                image: item.product.image,
                price: item.product.price,
            }));

            const totalPrice = cartItems.reduce(
                (acc, item) =>
                    acc + item.product.price * item.quantity,
                0
            );

            // CREATE ORDER
            await axios.post(
                "http://localhost:5000/api/orders",
                {
                    orderItems,
                    shippingAddress: {
                        address,
                        city,
                        postalCode,
                        country: "India",
                    },
                    paymentMethod: "Cash On Delivery",
                    totalPrice,
                },
                {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                }
            );

            toast.success("Order Placed Successfully 🚀");

            // CLEAR CART
            for (const item of cartItems) {

                await axios.delete(
                    `http://localhost:5000/api/cart/${item._id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${userInfo.token}`,
                        },
                    }
                );

            }

            navigate("/");
        } catch (error) {

            toast.error("Order failed");

        }

    };

    return (

        <div
            className="min-h-screen
      bg-gradient-to-b
      from-black via-[#111827] to-[#0f172a]
      text-white px-6 py-28"
        >

            <div className="max-w-3xl mx-auto">

                <motion.div

                    initial={{ opacity: 0, y: 60 }}

                    animate={{ opacity: 1, y: 0 }}

                    transition={{ duration: 0.7 }}

                    className="bg-[#111827]
          border border-gray-800
          rounded-3xl p-10"
                >

                    <h1 className="text-5xl font-extrabold mb-10">

                        Checkout
                        <span className="text-green-400">
                            {" "}Now
                        </span>

                    </h1>

                    <form
                        onSubmit={placeOrderHandler}
                        className="space-y-6"
                    >

                        <input
                            type="text"
                            placeholder="Address"
                            value={address}
                            onChange={(e) =>
                                setAddress(e.target.value)
                            }
                            required
                            className="w-full p-4 rounded-xl
              bg-[#0f172a]
              border border-gray-700 outline-none"
                        />

                        <input
                            type="text"
                            placeholder="City"
                            value={city}
                            onChange={(e) =>
                                setCity(e.target.value)
                            }
                            required
                            className="w-full p-4 rounded-xl
              bg-[#0f172a]
              border border-gray-700 outline-none"
                        />

                        <input
                            type="text"
                            placeholder="Postal Code"
                            value={postalCode}
                            onChange={(e) =>
                                setPostalCode(e.target.value)
                            }
                            required
                            className="w-full p-4 rounded-xl
              bg-[#0f172a]
              border border-gray-700 outline-none"
                        />

                        <button
                            type="submit"
                            className="w-full
              bg-gradient-to-r
              from-green-500 to-cyan-500
              py-4 rounded-2xl
              text-xl font-bold"
                        >

                            Place Order

                        </button>

                    </form>

                </motion.div>

            </div>

        </div>
    );
};

export default CheckoutPage;