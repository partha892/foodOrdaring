import React from "react";
import {
  ShoppingBag,
  IndianRupee,
  UtensilsCrossed,
  Users,
  Star,
  Eye,
  Plus,
} from "lucide-react";

function RestaurantDashboard() {
  const recentOrders = [
    {
      id: "#ORD1001",
      customer: "Rahul Sharma",
      food: "Cheese Burger",
      amount: 399,
      status: "Delivered",
    },
    {
      id: "#ORD1002",
      customer: "John Doe",
      food: "Chicken Pizza",
      amount: 699,
      status: "Preparing",
    },
    {
      id: "#ORD1003",
      customer: "Alex",
      food: "French Fries",
      amount: 199,
      status: "Pending",
    },
  ];

  const topFoods = [
    {
      id: 1,
      name: "Cheese Burger",
      sold: 320,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    },
    {
      id: 2,
      name: "Chicken Pizza",
      sold: 280,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    },
    {
      id: 3,
      name: "Cold Coffee",
      sold: 190,
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold">
              Restaurant Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Welcome back 👋
            </p>
          </div>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl flex items-center gap-2">
            <Plus />
            Add Food
          </button>

        </div>

        {/* Statistics */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white rounded-2xl shadow p-6">
            <ShoppingBag className="text-orange-500 mb-3" size={35} />
            <h2 className="text-3xl font-bold">245</h2>
            <p className="text-gray-500 mt-2">Total Orders</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <IndianRupee className="text-green-500 mb-3" size={35} />
            <h2 className="text-3xl font-bold">₹58,240</h2>
            <p className="text-gray-500 mt-2">Revenue</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <UtensilsCrossed className="text-blue-500 mb-3" size={35} />
            <h2 className="text-3xl font-bold">48</h2>
            <p className="text-gray-500 mt-2">Food Items</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <Users className="text-purple-500 mb-3" size={35} />
            <h2 className="text-3xl font-bold">1,540</h2>
            <p className="text-gray-500 mt-2">Customers</p>
          </div>

        </div>

        {/* Top Foods */}

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">

            <div className="flex justify-between mb-6">

              <h2 className="text-2xl font-bold">
                Top Selling Foods
              </h2>

              <button className="text-orange-500 font-semibold">
                View All
              </button>

            </div>

            <div className="space-y-5">

              {topFoods.map((food) => (

                <div
                  key={food.id}
                  className="flex items-center justify-between border-b pb-5"
                >

                  <div className="flex items-center gap-4">

                    <img
                      src={food.image}
                      alt=""
                      className="w-20 h-20 rounded-xl object-cover"
                    />

                    <div>

                      <h3 className="font-bold text-lg">
                        {food.name}
                      </h3>

                      <p className="text-gray-500">
                        Sold : {food.sold}
                      </p>

                    </div>

                  </div>

                  <button className="text-orange-500">
                    <Eye />
                  </button>

                </div>

              ))}

            </div>

          </div>

         

        </div>

        {/* Recent Orders */}

        <div className="bg-white rounded-2xl shadow p-6 mt-10">

          <div className="flex justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Recent Orders
            </h2>

            <button className="text-orange-500 font-semibold">
              View All
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="text-left border-b">

                  <th className="py-4">Order ID</th>

                  <th>Customer</th>

                  <th>Food</th>

                  <th>Amount</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {recentOrders.map((order) => (

                  <tr
                    key={order.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="py-5">{order.id}</td>

                    <td>{order.customer}</td>

                    <td>{order.food}</td>

                    <td>₹{order.amount}</td>

                    <td>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          order.status === "Delivered"
                            ? "bg-green-100 text-green-600"
                            : order.status === "Preparing"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RestaurantDashboard;