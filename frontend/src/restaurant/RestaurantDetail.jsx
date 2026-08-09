import React, { useState } from "react";
import {
  Star,
  Clock,
  MapPin,
  ShoppingCart,
  Heart,
  Plus,
} from "lucide-react";

function RestaurantDetails() {
  const [category, setCategory] = useState("All");

  const restaurant = {
    name: "Burger House",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600",
    rating: 4.8,
    reviews: 1540,
    address: "Salt Lake, Kolkata",
    delivery: "25-30 mins",
    cuisine: "Fast Food • Burgers • Pizza",
    description:
      "Serving delicious burgers, pizzas, fries and refreshing drinks since 2018.",
  };

  const categories = [
    "All",
    "Burger",
    "Pizza",
    "Fries",
    "Drinks",
  ];

  const foods = [
    {
      id: 1,
      name: "Cheese Burger",
      category: "Burger",
      price: 199,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    },
    {
      id: 2,
      name: "Chicken Pizza",
      category: "Pizza",
      price: 399,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    },
    {
      id: 3,
      name: "French Fries",
      category: "Fries",
      price: 149,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800",
    },
    {
      id: 4,
      name: "Cold Coffee",
      category: "Drinks",
      price: 129,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
    },
  ];

  const filteredFoods =
    category === "All"
      ? foods
      : foods.filter((item) => item.category === category);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Banner */}

      <div className="relative h-[420px]">

        <img
          src={restaurant.image}
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute bottom-10 left-10 text-white">

          <h1 className="text-5xl font-bold">
            {restaurant.name}
          </h1>

          <p className="mt-3 text-lg">
            {restaurant.description}
          </p>

          <div className="flex flex-wrap gap-6 mt-6">

          

            <div className="flex items-center gap-2">
              <Clock />
              {restaurant.delivery}
            </div>

            <div className="flex items-center gap-2">
              <MapPin />
              {restaurant.address}
            </div>

          </div>

        </div>

      </div>

      {/* Content */}

      <div className="max-w-7xl mx-auto px-5 py-10 grid lg:grid-cols-4 gap-8">

        {/* Left */}

        <div className="lg:col-span-3">

          {/* Categories */}

          <div className="flex gap-4 overflow-x-auto mb-8">

            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-3 rounded-full font-semibold whitespace-nowrap ${
                  category === cat
                    ? "bg-orange-500 text-white"
                    : "bg-white"
                }`}
              >
                {cat}
              </button>
            ))}

          </div>

          {/* Food Grid */}

          <div className="grid md:grid-cols-2 gap-8">

            {filteredFoods.map((food) => (

              <div
                key={food.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl duration-300"
              >

                <div className="relative">

                  <img
                    src={food.image}
                    alt=""
                    className="w-full h-56 object-cover"
                  />

                  <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow">

                    <Heart size={18} />

                  </button>

                </div>

                <div className="p-5">

                  <h2 className="text-2xl font-bold">
                    {food.name}
                  </h2>

                  <div className="flex justify-between mt-3">

                    <span className="text-orange-600 font-bold text-xl">
                      ₹{food.price}
                    </span>

                   
                  </div>

                  <button className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl flex justify-center items-center gap-2">

                    <Plus />

                    Add To Cart

                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>


      </div>
    </div>
  );
}

export default RestaurantDetails;