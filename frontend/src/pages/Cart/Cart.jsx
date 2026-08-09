import React, { useState } from "react";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  TicketPercent,
} from "lucide-react";

function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Cheese Burger",
      price: 199,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    },
    {
      id: 2,
      name: "Chicken Pizza",
      price: 399,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    },
  ]);

  const increaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const delivery = 49;
  const tax = 30;
  const total = subtotal + delivery + tax;

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-7xl mx-auto px-5">

        <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
          <ShoppingBag />
          My Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-6">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-2xl shadow p-5 flex gap-5"
              >

                <img
                  src={item.image}
                  alt=""
                  className="w-36 h-32 rounded-xl object-cover"
                />

                <div className="flex-1">

                  <h2 className="text-2xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-orange-600 text-xl mt-2">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-3 mt-5">

                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-gray-200 p-2 rounded-lg"
                    >
                      <Minus size={18} />
                    </button>

                    <span className="font-bold text-lg">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-orange-500 text-white p-2 rounded-lg"
                    >
                      <Plus size={18} />
                    </button>

                  </div>

                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500"
                >
                  <Trash2 />
                </button>

              </div>

            ))}

          </div>

          {/* Order Summary */}

          <div>

            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-5">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex items-center border rounded-xl overflow-hidden mb-6">

                <input
                  type="text"
                  placeholder="Coupon Code"
                  className="flex-1 p-3 outline-none"
                />

                <button className="bg-orange-500 text-white px-5 h-full">
                  <TicketPercent />
                </button>

              </div>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₹{delivery}</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>₹{tax}</span>
                </div>

                <hr />

                <div className="flex justify-between font-bold text-2xl">

                  <span>Total</span>

                  <span className="text-orange-600">
                    ₹{total}
                  </span>

                </div>

              </div>

              <button className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-semibold">
                Order Now
              </button>

              <button className="w-full mt-4 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-4 rounded-xl font-semibold transition">
                Continue Shopping
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Cart;