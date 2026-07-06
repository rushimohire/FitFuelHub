import { Link, useNavigate } from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  FaDumbbell,
  FaBars,
  FaTimes,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";

import { useState } from "react";

const Navbar = () => {

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const logoutHandler = () => {

    localStorage.removeItem("userInfo");

    navigate("/login");

    setMenuOpen(false);

  };

  return (

    <motion.nav

      initial={{ y: -100 }}

      animate={{ y: 0 }}

      transition={{ duration: 0.6 }}

      className="fixed top-0 left-0 w-full z-50
      bg-black/50 backdrop-blur-xl
      border-b border-white/10"
    >

      <div
        className="max-w-7xl mx-auto
        px-4 md:px-6 py-4
        flex items-center justify-between"
      >

        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
        >

          <motion.div

            whileHover={{
              rotate: 15,
              scale: 1.1,
            }}

            className="bg-gradient-to-r
            from-green-400 to-cyan-400
            p-2 rounded-xl shadow-lg"
          >

            <FaDumbbell className="text-black text-2xl" />

          </motion.div>

          <div>

            <h1
              className="text-2xl md:text-3xl font-extrabold
              bg-gradient-to-r from-green-400 to-cyan-400
              bg-clip-text text-transparent"
            >

              FitFuelHub

            </h1>

            <p className="text-gray-400 text-xs">
              Fuel Your Fitness
            </p>

          </div>

        </Link>

        {/* DESKTOP MENU */}
        <div
          className="hidden md:flex
          items-center gap-8 text-lg"
        >

          <Link
            to="/"
            className="hover:text-green-400 transition"
          >
            Home
          </Link>

          {userInfo && (

            <>
              <Link
                to="/cart"
                className="flex items-center gap-2
                hover:text-green-400 transition"
              >

                <FaShoppingCart />

                Cart

              </Link>

              <Link
                to="/myorders"
                className="hover:text-green-400 transition"
              >
                My Orders
              </Link>

              {userInfo.role === "admin" && (

                <Link
                  to="/admin"
                  className="bg-gradient-to-r
                  from-cyan-500 to-blue-500
                  px-4 py-2 rounded-full
                  font-semibold hover:scale-105
                  transition"
                >

                  Admin Dashboard

                </Link>

              )}

              <div
                className="flex items-center gap-2
                bg-[#111827] px-4 py-2
                rounded-full border border-gray-700"
              >

                <FaUser className="text-cyan-400" />

                <span className="text-cyan-400">
                  {userInfo.name}
                </span>

              </div>

              <motion.button

                whileHover={{ scale: 1.05 }}

                whileTap={{ scale: 0.95 }}

                onClick={logoutHandler}

                className="bg-red-500
                hover:bg-red-600
                px-5 py-2 rounded-full
                font-semibold transition"
              >

                Logout

              </motion.button>
            </>

          )}

          {!userInfo && (

            <>
              <Link
                to="/login"
                className="hover:text-green-400 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-gradient-to-r
                from-green-500 to-cyan-500
                px-5 py-2 rounded-full
                font-semibold hover:scale-105
                transition"
              >

                Register

              </Link>
            </>

          )}

        </div>

        {/* MOBILE MENU BUTTON */}
        <button

          onClick={() =>
            setMenuOpen(!menuOpen)
          }

          className="md:hidden text-3xl"
        >

          {menuOpen
            ? <FaTimes />
            : <FaBars />}

        </button>

      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {menuOpen && (

          <motion.div

            initial={{
              opacity: 0,
              y: -30,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: -30,
            }}

            className="md:hidden
            bg-[#0f172a]
            border-t border-gray-800
            px-6 py-6 space-y-5"
          >

            <Link
              to="/"
              onClick={() =>
                setMenuOpen(false)
              }
              className="block text-lg
              hover:text-green-400"
            >
              Home
            </Link>

            {userInfo ? (

              <>

                <Link
                  to="/cart"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="block text-lg
                  hover:text-green-400"
                >
                  Cart
                </Link>

                <Link
                  to="/myorders"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="block text-lg
                  hover:text-green-400"
                >
                  My Orders
                </Link>

                {userInfo.role === "admin" && (

                  <Link
                    to="/admin"
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="block text-lg
                    text-cyan-400"
                  >
                    Admin Dashboard
                  </Link>

                )}

                <div
                  className="text-cyan-400
                  font-semibold"
                >
                  {userInfo.name}
                </div>

                <button

                  onClick={logoutHandler}

                  className="w-full bg-red-500
                  py-3 rounded-xl
                  font-semibold"
                >

                  Logout

                </button>

              </>

            ) : (

              <>

                <Link
                  to="/login"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="block text-lg
                  hover:text-green-400"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="block text-lg
                  hover:text-green-400"
                >
                  Register
                </Link>

              </>

            )}

          </motion.div>

        )}

      </AnimatePresence>

    </motion.nav>
  );
};

export default Navbar;