import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import API from "../api/productApi";

// const ProductTable = () => {
const ProductTable = ({
  setEditProduct,
}) => {

  const [products, setProducts] = useState([]);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const fetchProducts = async () => {

    try {

      const { data } = await API.get("/");

      setProducts(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProducts();

  }, []);

  const deleteHandler = async (id) => {

    try {

      await API.delete(`/${id}`, {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });

      toast.success("Product Deleted");

      fetchProducts();

    } catch (error) {

      toast.error("Delete failed");

    }

  };

  return (

    <motion.div

      initial={{ opacity: 0, y: 60 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.6 }}

      className="mt-16"
    >

      <h2 className="text-4xl font-bold mb-8">

        Manage
        <span className="text-cyan-400">
          {" "}Products
        </span>

      </h2>

      <div
        className="overflow-x-auto
        bg-[#111827]
        border border-gray-800
        rounded-3xl"
      >

        <table className="w-full">

          <thead
            className="bg-[#0f172a]
            text-left"
          >

            <tr>

              <th className="p-5">Image</th>

              <th className="p-5">Name</th>

              <th className="p-5">Price</th>

              <th className="p-5">Stock</th>

              <th className="p-5">Action</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr
                key={product._id}
                className="border-t border-gray-800"
              >

                <td className="p-5">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-xl"
                  />

                </td>

                <td className="p-5 font-semibold">
                  {product.name}
                </td>

                <td className="p-5">
                  ₹{product.price}
                </td>

                <td className="p-5">
                  {product.stock}
                </td>

                <td className="p-5">

                  <button

                    onClick={() =>
                      setEditProduct(product)
                    }

                    className="bg-cyan-500
  px-4 py-2 rounded-xl"
                  >

                    Edit

                  </button>

                  <button

                    onClick={() =>
                      deleteHandler(product._id)
                    }

                    className="bg-red-500
                    px-4 py-2 rounded-xl"
                  >

                    Delete

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </motion.div>
  );
};

export default ProductTable;