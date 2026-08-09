import React, { useState } from "react";
import { Search, MapPin, Star, Clock, Filter } from "lucide-react";

function AllRestaurants() {
  const [search, setSearch] = useState("");

  const restaurants = [
    {
      id: 1,
      name: "Burger House",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800",
      rating: 4.8,
      address: "Salt Lake, Kolkata",
      delivery: "25-30 min",
      category: "Fast Food",
    },
    {
      id: 2,
      name: "Pizza Corner",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
      rating: 4.6,
      address: "Park Street, Kolkata",
      delivery: "20-25 min",
      category: "Italian",
    },
    {
      id: 3,
      name: "Biryani King",
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800",
      rating: 4.9,
      address: "New Town, Kolkata",
      delivery: "30-35 min",
      category: "Biryani",
    },
    {
      id: 4,
      name: "Chinese Wok",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
      rating: 4.7,
      address: "Howrah",
      delivery: "25 min",
      category: "Chinese",
    },
    {
      id: 5,
      name: "Royal Indian",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
      rating: 4.5,
      address: "Durgapur",
      delivery: "35 min",
      category: "Indian",
    },
    {
      id: 6,
      name: "Sweet Heaven",
      image:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800",
      rating: 4.9,
      address: "Kharagpur",
      delivery: "15-20 min",
      category: "Desserts",
    },
  ];

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 py-16">
        <div className="max-w-7xl mx-auto px-5">
          <h1 className="text-5xl font-bold text-white mb-3">
            Discover Restaurants
          </h1>

          <p className="text-orange-100 text-lg mb-8">
            Order delicious food from your favorite restaurants.
          </p>

          <div className="bg-white rounded-xl shadow-lg flex items-center px-5 py-4">
            <Search className="text-gray-500" />

            <input
              type="text"
              placeholder="Search restaurant..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full ml-3 outline-none"
            />

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg flex items-center gap-2">
              <Filter size={18} />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Restaurant List */}

      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
            Popular Restaurants
          </h2>

          <span className="text-gray-500">
            {filteredRestaurants.length} Restaurants Found
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRestaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">

                <div className="flex justify-between items-center">

                  <h3 className="text-2xl font-bold">
                    {restaurant.name}
                  </h3>

                  <div className="bg-green-600 text-white px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star size={15} fill="white" />
                    {restaurant.rating}
                  </div>

                </div>

                <p className="text-orange-500 mt-2">
                  {restaurant.category}
                </p>

                <div className="flex items-center gap-2 mt-4 text-gray-600">
                  <MapPin size={18} />
                  <span>{restaurant.address}</span>
                </div>

                <div className="flex items-center gap-2 mt-2 text-gray-600">
                  <Clock size={18} />
                  <span>{restaurant.delivery}</span>
                </div>

                <button className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition">
                  View Restaurant
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}

        <div className="flex justify-center mt-12 gap-3">
          <button className="w-10 h-10 rounded-lg bg-white shadow hover:bg-orange-500 hover:text-white">
            1
          </button>

          <button className="w-10 h-10 rounded-lg bg-white shadow hover:bg-orange-500 hover:text-white">
            2
          </button>

          <button className="w-10 h-10 rounded-lg bg-white shadow hover:bg-orange-500 hover:text-white">
            3
          </button>

          <button className="px-5 rounded-lg bg-orange-500 text-white">
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default AllRestaurants;