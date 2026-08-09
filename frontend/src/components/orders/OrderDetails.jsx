import React from "react";
import {
  MapPin,
  Phone,
  Calendar,
  CreditCard,
  Clock,
  CheckCircle,
  Package,
  ChefHat,
  Bike,
} from "lucide-react";

function OrderDetails() {
  const order = {
    id: "#ORD1025",
    restaurant: "Burger House",
    customer: "Partha Pratim Bhukta",
    phone: "+91 9876543210",
    address: "Salt Lake, Kolkata",
    date: "06 Aug 2026",
    payment: "Online (Paid)",
    total: 847,
    status: "Preparing",
    items: [
      {
        id: 1,
        name: "Cheese Burger",
        qty: 2,
        price: 199,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
      },
      {
        id: 2,
        name: "French Fries",
        qty: 1,
        price: 149,
        image:
          "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500",
      },
      {
        id: 3,
        name: "Cold Coffee",
        qty: 2,
        price: 150,
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
      },
    ],
  };

  const timeline = [
    {
      title: "Order Placed",
      icon: <CheckCircle className="text-green-600" />,
      active: true,
    },
    {
      title: "Preparing Food",
      icon: <ChefHat className="text-orange-500" />,
      active: true,
    },
    {
      title: "Out For Delivery",
      icon: <Bike className="text-gray-400" />,
      active: false,
    },
    {
      title: "Delivered",
      icon: <Package className="text-gray-400" />,
      active: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-7xl mx-auto px-5">

        <h1 className="text-4xl font-bold mb-8">
          Order Details
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left */}

          <div className="lg:col-span-2 space-y-8">

            {/* Order Info */}

            <div className="bg-white rounded-2xl shadow p-8">

              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">
                  {order.restaurant}
                </h2>

                <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">
                  {order.status}
                </span>

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                <div className="space-y-4">

                  <div className="flex items-center gap-3">
                    <Calendar />
                    {order.date}
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone />
                    {order.phone}
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin />
                    {order.address}
                  </div>

                </div>

                <div className="space-y-4">

                  <div>
                    <strong>Order ID</strong>
                    <p>{order.id}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <CreditCard />
                    {order.payment}
                  </div>

                </div>

              </div>

            </div>

            {/* Ordered Items */}

            <div className="bg-white rounded-2xl shadow p-8">

              <h2 className="text-2xl font-bold mb-6">
                Ordered Items
              </h2>

              <div className="space-y-5">

                {order.items.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-5"
                  >

                    <div className="flex gap-4">

                      <img
                        src={item.image}
                        alt=""
                        className="w-24 h-24 rounded-xl object-cover"
                      />

                      <div>

                        <h3 className="font-bold text-lg">
                          {item.name}
                        </h3>

                        <p>Qty : {item.qty}</p>

                        <p className="text-orange-600 font-semibold">
                          ₹{item.price}
                        </p>

                      </div>

                    </div>

                    <div className="font-bold text-xl">
                      ₹{item.price * item.qty}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="space-y-8">

            {/* Timeline */}

            <div className="bg-white rounded-2xl shadow p-6">

              <h2 className="text-2xl font-bold mb-6">
                Order Tracking
              </h2>

              <div className="space-y-6">

                {timeline.map((step, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >

                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        step.active
                          ? "bg-orange-100"
                          : "bg-gray-100"
                      }`}
                    >
                      {step.icon}
                    </div>

                    <span
                      className={`font-semibold ${
                        step.active
                          ? "text-black"
                          : "text-gray-400"
                      }`}
                    >
                      {step.title}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* Payment */}

            <div className="bg-white rounded-2xl shadow p-6">

              <h2 className="text-2xl font-bold mb-6">
                Payment Summary
              </h2>

              <div className="space-y-3">

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹768</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₹49</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>₹30</span>
                </div>

                <hr />

                <div className="flex justify-between text-2xl font-bold">

                  <span>Total</span>

                  <span className="text-orange-600">
                    ₹{order.total}
                  </span>

                </div>

              </div>

            </div>

            <button className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-semibold">
              Cancel Order
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default OrderDetails;