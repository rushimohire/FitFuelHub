import { useState } from "react";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import API from "../api/authApi";

import { useNavigate } from "react-router-dom";

const LoginPage = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    email: "",
    password: "",

  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const { data } = await API.post(
        "/login",
        formData
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      toast.success("Login Successful 🚀");

      navigate("/");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Invalid credentials"
      );

    }

  };

  return (

    <div
      className="min-h-screen
      bg-gradient-to-b
      from-black via-[#111827] to-[#0f172a]
      flex items-center justify-center px-6"
    >

      <motion.div

        initial={{ opacity: 0, y: 80 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.7 }}

        className="w-full max-w-lg
        bg-[#111827]/80
        backdrop-blur-lg
        border border-gray-800
        rounded-3xl p-10
        shadow-2xl shadow-cyan-500/10"
      >

        <h2
          className="text-5xl font-extrabold
          text-center"
        >

          Welcome
          <span className="text-cyan-400">
            {" "}Back
          </span>

        </h2>

        <p className="text-gray-400 text-center mt-4">
          Login to continue your fitness journey 💪
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-4 rounded-xl
            bg-[#0f172a]
            border border-gray-700
            outline-none focus:border-cyan-400"
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-4 rounded-xl
            bg-[#0f172a]
            border border-gray-700
            outline-none focus:border-cyan-400"
          />

          {/* BUTTON */}
          <motion.button

            whileHover={{ scale: 1.03 }}

            whileTap={{ scale: 0.95 }}

            type="submit"

            className="w-full
            bg-gradient-to-r
            from-cyan-500 to-green-500
            py-4 rounded-xl
            text-xl font-bold
            shadow-xl shadow-cyan-500/20"
          >

            Login Now

          </motion.button>
          <p className="text-center text-gray-400 mt-6">

            Don’t have an account?

            <span
              onClick={() => navigate("/register")}
              className="text-cyan-400 cursor-pointer ml-2"
            >
              Register
            </span>

          </p>

        </form>

      </motion.div>

    </div>
  );
};

export default LoginPage;