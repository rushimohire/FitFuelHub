import { useEffect, useState } from "react";

import axios from "axios";

const AdminReportsPage = () => {

  const [users, setUsers] =
    useState([]);

  const [orders, setOrders] =
    useState([]);

  const [stats, setStats] =
    useState({});

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  // FETCH USERS
  const fetchUsers = async () => {

    try {

      const { data } =
        await axios.get(
          "http://localhost:5000/api/admin/users",
          {
            headers: {
              Authorization:
                `Bearer ${userInfo.token}`,
            },
          }
        );

      setUsers(data);

    } catch (error) {

      console.log(error);

    }

  };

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

    }

  };

  // FETCH STATS
  const fetchStats = async () => {

    try {

      const { data } =
        await axios.get(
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

    fetchUsers();

    fetchOrders();

    fetchStats();

  }, []);

  return (

    <div
      className="min-h-screen
      bg-gray-100
      px-6 py-24"
    >

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="mb-12">

          <h1
            className="text-5xl
            font-bold text-black"
          >

            Admin Reports

          </h1>

          <p
            className="text-gray-600
            mt-3"
          >

            FitFuelHub Analytics
            & Monitoring Reports

          </p>

        </div>

        {/* USER REPORT */}
        <div
          className="bg-white
          rounded-3xl
          overflow-hidden
          shadow-xl mb-14"
        >

          <div
            className="bg-green-600
            px-6 py-5"
          >

            <h2
              className="text-3xl
              text-white font-bold"
            >

              USER REPORT

            </h2>

          </div>

          <table
            className="w-full
            text-black"
          >

            <thead
              className="bg-gray-100"
            >

              <tr>

                <th className="p-4 border">
                  Sr No
                </th>

                <th className="p-4 border">
                  Name
                </th>

                <th className="p-4 border">
                  Email
                </th>

                <th className="p-4 border">
                  Role
                </th>

              </tr>

            </thead>

            <tbody>

              {users.map(
                (user, index) => (

                <tr
                  key={user._id}
                >

                  <td className="p-4 border">
                    {index + 1}
                  </td>

                  <td className="p-4 border">
                    {user.name}
                  </td>

                  <td className="p-4 border">
                    {user.email}
                  </td>

                  <td className="p-4 border">
                    {user.role}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* ORDER REPORT */}
        <div
          className="bg-white
          rounded-3xl
          overflow-hidden
          shadow-xl mb-14"
        >

          <div
            className="bg-cyan-600
            px-6 py-5"
          >

            <h2
              className="text-3xl
              text-white font-bold"
            >

              ORDERS REPORT

            </h2>

          </div>

          <table
            className="w-full
            text-black"
          >

            <thead
              className="bg-gray-100"
            >

              <tr>

                <th className="p-4 border">
                  Sr No
                </th>

                <th className="p-4 border">
                  Customer
                </th>

                <th className="p-4 border">
                  Product
                </th>

                <th className="p-4 border">
                  Amount
                </th>

                <th className="p-4 border">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {orders.map(
                (order, index) => (

                <tr
                  key={order._id}
                >

                  <td className="p-4 border">
                    {index + 1}
                  </td>

                  <td className="p-4 border">

                    {order.user?.name}

                  </td>

                  <td className="p-4 border">

                    {
                      order.orderItems?.[0]
                        ?.name
                    }

                  </td>

                  <td className="p-4 border">

                    ₹{order.totalPrice}

                  </td>

                  <td className="p-4 border">

                    {order.isDelivered ? (

                      <span
                        className="text-green-600
                        font-bold"
                      >

                        Delivered

                      </span>

                    ) : (

                      <span
                        className="text-yellow-600
                        font-bold"
                      >

                        Pending

                      </span>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* REVENUE REPORT */}
        <div
          className="bg-white
          rounded-3xl
          overflow-hidden
          shadow-xl"
        >

          <div
            className="bg-yellow-500
            px-6 py-5"
          >

            <h2
              className="text-3xl
              text-white font-bold"
            >

              REVENUE REPORT

            </h2>

          </div>

          <table
            className="w-full
            text-black"
          >

            <tbody>

              <tr>

                <td className="p-5 border font-bold">
                  Total Revenue
                </td>

                <td className="p-5 border">
                  ₹{stats.revenue || 0}
                </td>

              </tr>

              <tr>

                <td className="p-5 border font-bold">
                  Total Orders
                </td>

                <td className="p-5 border">
                  {stats.orders || 0}
                </td>

              </tr>

              <tr>

                <td className="p-5 border font-bold">
                  Total Users
                </td>

                <td className="p-5 border">
                  {stats.users || 0}
                </td>

              </tr>

              <tr>

                <td className="p-5 border font-bold">
                  Total Products
                </td>

                <td className="p-5 border">
                  {stats.products || 0}
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AdminReportsPage;