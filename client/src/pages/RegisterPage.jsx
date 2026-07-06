import { useState } from "react";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import API from "../api/authApi";

import { useNavigate } from "react-router-dom";

const RegisterPage = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    password: "",
    fitnessGoal: "Muscle Gain",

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
        "/register",
        formData
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      toast.success("Registration Successful 🚀");

      navigate("/");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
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
        shadow-2xl shadow-green-500/10"
      >

        <h2
          className="text-5xl font-extrabold
          text-center"
        >

          Create
          <span className="text-green-400">
            {" "}Account
          </span>

        </h2>

        <p className="text-gray-400 text-center mt-4">
          Join FitFuelHub and transform your fitness journey 🚀
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >

          {/* NAME */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-4 rounded-xl
            bg-[#0f172a]
            border border-gray-700
            outline-none focus:border-green-400"
          />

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
            outline-none focus:border-green-400"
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
            outline-none focus:border-green-400"
          />

          {/* FITNESS GOAL */}
          <select
            name="fitnessGoal"
            value={formData.fitnessGoal}
            onChange={handleChange}
            className="w-full p-4 rounded-xl
            bg-[#0f172a]
            border border-gray-700
            outline-none focus:border-green-400"
          >

            <option>Muscle Gain</option>

            <option>Weight Loss</option>

            <option>Strength</option>

          </select>

          {/* BUTTON */}
          <motion.button

            whileHover={{ scale: 1.03 }}

            whileTap={{ scale: 0.95 }}

            type="submit"

            className="w-full
            bg-gradient-to-r
            from-green-500 to-cyan-500
            py-4 rounded-xl
            text-xl font-bold
            shadow-xl shadow-green-500/20"
          >

            Register Now

          </motion.button>

          <p className="text-center text-gray-400 mt-6">

            Already have an account?

            <span
              onClick={() => navigate("/login")}
              className="text-green-400 cursor-pointer ml-2"
            >
              Login
            </span>

          </p>

        </form>

      </motion.div>


    </div>
  );
};

export default RegisterPage;