import { motion } from "framer-motion";

import AddProductForm from "../components/AddProductForm";
import ProductTable from "../components/ProductTable";


import {
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaMoneyBillWave,
  FaFileAlt,
} from "react-icons/fa";

import { useEffect, useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {

  const navigate = useNavigate();

  const [editProduct, setEditProduct] =
    useState(null);

  const [stats, setStats] = useState({});

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  // FETCH STATS
  const fetchStats = async () => {

    try {

      const { data } = await axios.get(
        "http://localhost:5000/api/admin/stats",
        {
          headers: {
            Authorization:
              `Bearer ${userInfo.token}`,
          },
        }
      );

      setStats(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchStats();

  }, []);

  // SCROLL FUNCTION
  const scrollToSection = (id) => {

    const section =
      document.getElementById(id);

    section?.scrollIntoView({
      behavior: "smooth",
    });

  };

  return (

    <div
      className="min-h-screen
      bg-gradient-to-b
      from-black via-[#0f172a]
      to-black
      text-white px-4 sm:px-6 py-28"
    >

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.div

          initial={{ opacity: 0, y: 60 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.7 }}

          className="mb-16"
        >

          <h1
            className="text-5xl
            md:text-7xl
            font-extrabold
            leading-tight"
          >

            Admin

            <span
              className="text-green-400
              drop-shadow-[0_0_15px_rgba(74,222,128,0.6)]"
            >
              {" "}Dashboard
            </span>

          </h1>

          <p
            className="text-gray-400
            mt-5 text-lg"
          >

            Manage Products, Orders,
            Users & Reports

          </p>

        </motion.div>

        {/* TOP CARDS */}
        <div
          className="grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-5
          gap-7"
        >

          {/* PRODUCTS */}
          <motion.div

            whileHover={{
              scale: 1.04,
              y: -5,
            }}

            onClick={() =>
              scrollToSection("products-section")
            }

            className="group cursor-pointer
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border border-gray-800
            rounded-[30px]
            p-8 shadow-2xl
            hover:border-green-500
            transition duration-500"
          >

            <div
              className="w-20 h-20
              rounded-2xl
              bg-green-500/10
              flex items-center
              justify-center"
            >

              <FaBoxOpen
                className="text-5xl
                text-green-400"
              />

            </div>

            <h2
              className="text-5xl
              font-bold mt-8"
            >

              {stats.products || 0}

            </h2>

            <p
              className="text-gray-400
              mt-3 text-lg"
            >

              Total Products

            </p>

          </motion.div>

          {/* ORDERS */}
          <motion.div

            whileHover={{
              scale: 1.04,
              y: -5,
            }}

            onClick={() =>
              navigate("/admin/orders")
            }

            className="group cursor-pointer
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border border-gray-800
            rounded-[30px]
            p-8 shadow-2xl
            hover:border-cyan-500
            transition duration-500"
          >

            <div
              className="w-20 h-20
              rounded-2xl
              bg-cyan-500/10
              flex items-center
              justify-center"
            >

              <FaShoppingCart
                className="text-5xl
                text-cyan-400"
              />

            </div>

            <h2
              className="text-5xl
              font-bold mt-8"
            >

              {stats.orders || 0}

            </h2>

            <p
              className="text-gray-400
              mt-3 text-lg"
            >

              Total Orders

            </p>

          </motion.div>

          {/* USERS */}
          <motion.div

            whileHover={{
              scale: 1.04,
              y: -5,
            }}

            onClick={() =>
              navigate("")
            }

            className="group cursor-pointer
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border border-gray-800
            rounded-[30px]
            p-8 shadow-2xl
            hover:border-pink-500
            transition duration-500"
          >

            <div
              className="w-20 h-20
              rounded-2xl
              bg-pink-500/10
              flex items-center
              justify-center"
            >

              <FaUsers
                className="text-5xl
                text-pink-400"
              />

            </div>

            <h2
              className="text-5xl
              font-bold mt-8"
            >

              {stats.users || 0}

            </h2>

            <p
              className="text-gray-400
              mt-3 text-lg"
            >

              Active Users

            </p>

          </motion.div>

          {/* REVENUE */}
          <motion.div

            whileHover={{
              scale: 1.04,
              y: -5,
            }}

            className="group
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border border-gray-800
            rounded-[30px]
            p-8 shadow-2xl
            hover:border-yellow-500
            transition duration-500"
          >

            <div
              className="w-20 h-20
              rounded-2xl
              bg-yellow-500/10
              flex items-center
              justify-center"
            >

              <FaMoneyBillWave
                className="text-5xl
                text-yellow-400"
              />

            </div>

            <h2
              className="text-4xl
              font-bold mt-8"
            >

              ₹{stats.revenue || 0}

            </h2>

            <p
              className="text-gray-400
              mt-3 text-lg"
            >

              Total Revenue

            </p>

          </motion.div>

          {/* REPORTS */}
          <motion.div

            whileHover={{
              scale: 1.04,
              y: -5,
            }}

            onClick={() =>
              navigate("/admin/reports")
            }

            className="group cursor-pointer
            bg-gradient-to-br
            from-blue-600
            via-blue-700
            to-indigo-800
            rounded-[30px]
            p-8 shadow-2xl
            hover:shadow-blue-500/30
            transition duration-500"
          >

            <div
              className="w-20 h-20
              rounded-2xl
              bg-white/10
              flex items-center
              justify-center"
            >

              <FaFileAlt
                className="text-5xl
                text-white"
              />

            </div>

            <h2
              className="text-4xl
              font-bold mt-8"
            >

              Reports

            </h2>

            <p
              className="text-gray-200
              mt-3 text-lg"
            >

              Open Analytics

            </p>

          </motion.div>

        </div>

      </div>

      {/* PRODUCT SECTION */}
      <div
        id="products-section"
        className="max-w-7xl mx-auto mt-28"
      >

        <AddProductForm
          editProduct={editProduct}
          setEditProduct={setEditProduct}
        />

        <div className="mt-16">

          <ProductTable
            setEditProduct={setEditProduct}
          />

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;