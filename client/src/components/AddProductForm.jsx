import { useState, useEffect } from "react";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import API from "../api/productApi";

const AddProductForm = ({
  editProduct,
  setEditProduct,
}) => {

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const [formData, setFormData] = useState({

    name: "",
    brand: "",
    category: "",
    description: "",
    image: "",
    price: "",
    stock: "",
    goalType: "Muscle Gain",

  });

  // EDIT PRODUCT AUTO FILL
  useEffect(() => {

    if (editProduct) {

      setFormData({

        name: editProduct.name || "",

        brand: editProduct.brand || "",

        category:
          editProduct.category || "",

        description:
          editProduct.description || "",

        image: editProduct.image || "",

        price: editProduct.price || "",

        stock: editProduct.stock || "",

        goalType:
          editProduct.goalType ||
          "Muscle Gain",

      });

    }

  }, [editProduct]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      // UPDATE PRODUCT
      if (editProduct) {

        await API.put(

          `/${editProduct._id}`,

          formData,

          {
            headers: {
              Authorization:
                `Bearer ${userInfo.token}`,
            },
          }
        );

        toast.success(
          "Product Updated 🚀"
        );

        setEditProduct(null);

      } else {

        // ADD PRODUCT
        await API.post(
          "/",
          formData,
          {
            headers: {
              Authorization:
                `Bearer ${userInfo.token}`,
            },
          }
        );

        toast.success(
          "Product Added 🚀"
        );

      }

      // RESET FORM
      setFormData({

        name: "",
        brand: "",
        category: "",
        description: "",
        image: "",
        price: "",
        stock: "",
        goalType: "Muscle Gain",

      });

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }

  };

  return (

    <motion.div

      initial={{ opacity: 0, y: 60 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.6 }}

      className="bg-[#111827]
      border border-gray-800
      rounded-3xl p-8 mt-14"
    >

      <h2 className="text-4xl font-bold mb-8">

        {editProduct
          ? "Update "
          : "Add "}

        <span className="text-green-400">

          Product

        </span>

      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none"
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          required
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none"
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
          required
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none"
        />

        <select
          name="goalType"
          value={formData.goalType}
          onChange={handleChange}
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none"
        >

          <option>
            Muscle Gain
          </option>

          <option>
            Weight Loss
          </option>

          <option>
            Strength
          </option>

        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          className="p-4 rounded-xl bg-[#0f172a]
          border border-gray-700 outline-none
          md:col-span-2 h-32"
        />

        <motion.button

          whileHover={{ scale: 1.03 }}

          whileTap={{ scale: 0.95 }}

          type="submit"

          className="md:col-span-2
          bg-gradient-to-r
          from-green-500 to-cyan-500
          py-4 rounded-xl
          text-xl font-bold"
        >

          {editProduct
            ? "Update Product"
            : "Add Product"}

        </motion.button>

      </form>

    </motion.div>
  );
};

export default AddProductForm;