import React from "react";
import {
  Clock,
  CheckCircle,
  XCircle,
  Package,
  Eye,
} from "lucide-react";

function MyOrders() {
  const orders = [
    {
      id: "#ORD1001",
      restaurant: "Burger House",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
      items: 3,
      total: 699,
      status: "Delivered",
      date: "05 Aug 2026",
    },
    {
      id: "#ORD1002",
      restaurant: "Pizza Corner",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
      items: 2,
      total: 499,
      status: "Preparing",
      date: "04 Aug 2026",
    },
    {
      id: "#ORD1003",
      restaurant: "Chinese Wok",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
      items: 1,
      total: 299,
      status: "Pending",
      date: "03 Aug 2026",
    },
    {
      id: "#ORD1004",
      restaurant: "Royal Indian",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600",
      items: 4,
      total: 999,
      status: "Cancelled",
      date: "01 Aug 2026",
    },
  ];

  const badge = (status) => {
    switch (status) {
      case "Delivered":
        return (
          <span className="bg-green-100 text-green-600 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
            <CheckCircle size={16} />
            Delivered
          </span>
        );

      case "Preparing":
        return (
          <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
            <Package size={16} />
            Preparing
          </span>
        );

      case "Pending":
        return (
          <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
            <Clock size={16} />
            Pending
          </span>
        );

      default:
        return (
          <span className="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
            <XCircle size={16} />
            Cancelled
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-7xl mx-auto px-5">

        <div className="flex justify-between items-center mb-10">

          <h1 className="text-4xl font-bold">
            My Orders
          </h1>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl">
            Order History
          </button>

        </div>

        <div className="space-y-8">

          {orders.map((order) => (

            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row"
            >

              <img
                src={order.image}
                alt=""
                className="w-full lg:w-72 h-60 object-cover"
              />

              <div className="flex-1 p-8">

                <div className="flex flex-col lg:flex-row justify-between">

                  <div>

                    <h2 className="text-2xl font-bold">
                      {order.restaurant}
                    </h2>

                    <p className="text-gray-500 mt-2">
                      Order ID : {order.id}
                    </p>

                    <p className="text-gray-500">
                      Date : {order.date}
                    </p>

                    <p className="mt-4">
                      Items :{" "}
                      <span className="font-semibold">
                        {order.items}
                      </span>
                    </p>

                    <p className="text-orange-600 text-2xl font-bold mt-3">
                      ₹{order.total}
                    </p>

                  </div>

                  <div className="mt-6 lg:mt-0">
                    {badge(order.status)}
                  </div>

                </div>

                <div className="flex gap-4 mt-8">

                  <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl">

                    <Eye size={18} />

                    View Details

                  </button>

                  {order.status !== "Cancelled" &&
                    order.status !== "Delivered" && (
                      <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl">
                        Cancel Order
                      </button>
                    )}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default MyOrders;