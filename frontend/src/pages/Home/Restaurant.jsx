import React from "react";
import {
  Heart,
  Star,
  Clock3,
  MapPin,
  ArrowRight,
} from "lucide-react";

function Restaurant() {
  const restaurants = [
  {
    id: 1,
    name: "The Spice Villa",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    cuisine: "North Indian • Mughlai",
    rating: 4.8,
    delivery: "25-30 min",
    location: "Park Street, Kolkata",
    offer: "50% OFF",
    deliveryFee: "₹29",
  },
  {
    id: 2,
    name: "Burger Factory",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800",
    cuisine: "Burger • American",
    rating: 4.6,
    delivery: "20-25 min",
    location: "Salt Lake",
    offer: "40% OFF",
    deliveryFee: "FREE",
  },
  {
    id: 3,
    name: "Pizza Hub",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    cuisine: "Italian • Pizza",
    rating: 4.9,
    delivery: "30-35 min",
    location: "New Town",
    offer: "Buy 1 Get 1",
    deliveryFee: "₹39",
  },
  {
    id: 4,
    name: "Royal Biryani House",
    image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=800",
    cuisine: "Biryani • Indian",
    rating: 4.7,
    delivery: "30 min",
    location: "Howrah",
    offer: "30% OFF",
    deliveryFee: "₹25",
  },
  {
    id: 5,
    name: "Chinese Express",
    image: "https://images.unsplash.com/photo-1515669097368-22e68427d265?w=800",
    cuisine: "Chinese • Asian",
    rating: 4.5,
    delivery: "20 min",
    location: "Rajarhat",
    offer: "Flat ₹100 OFF",
    deliveryFee: "FREE",
  },
  {
    id: 6,
    name: "Sweet Tooth",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    cuisine: "Desserts • Bakery",
    rating: 4.9,
    delivery: "15-20 min",
    location: "Dum Dum",
    offer: "20% OFF",
    deliveryFee: "₹19",
  },
  {
    id: 7,
    name: "Cafe Aroma",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
    cuisine: "Cafe • Coffee",
    rating: 4.8,
    delivery: "20-25 min",
    location: "Ballygunge",
    offer: "Free Coffee",
    deliveryFee: "FREE",
  },
  {
    id: 8,
    name: "Indian Spice",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    cuisine: "North Indian • Punjabi",
    rating: 4.7,
    delivery: "28 min",
    location: "Esplanade",
    offer: "60% OFF",
    deliveryFee: "₹35",
  },
  {
    id: 9,
    name: "Sushi World",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
    cuisine: "Japanese • Sushi",
    rating: 4.9,
    delivery: "35 min",
    location: "Sector V",
    offer: "25% OFF",
    deliveryFee: "₹49",
  },
  {
    id: 10,
    name: "Tandoori Nights",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800",
    cuisine: "Tandoori • BBQ",
    rating: 4.8,
    delivery: "30 min",
    location: "Behala",
    offer: "Flat ₹150 OFF",
    deliveryFee: "₹29",
  },
  {
    id: 11,
    name: "Momo Junction",
    image: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=800",
    cuisine: "Momos • Tibetan",
    rating: 4.6,
    delivery: "18 min",
    location: "Garia",
    offer: "15% OFF",
    deliveryFee: "FREE",
  },
  {
    id: 12,
    name: "Pasta Point",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
    cuisine: "Italian • Pasta",
    rating: 4.7,
    delivery: "25 min",
    location: "Lake Town",
    offer: "Combo Offer",
    deliveryFee: "₹25",
  },
];

  return (
    <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center mb-14">
          <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-semibold">
            🍽 Restaurants
          </span>

          <h1 className="text-5xl font-bold mt-5">
            Popular Restaurants
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Explore the highest-rated restaurants near you with exciting
            offers and lightning-fast delivery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {restaurants.map((restaurant) => (

            <div
              key={restaurant.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden group hover:-translate-y-2 duration-500"
            >

              <div className="relative overflow-hidden">

                <img
                  src={restaurant.image}
                  alt=""
                  className="w-full h-64 object-cover group-hover:scale-110 duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent"></div>

                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  {restaurant.offer}
                </span>

                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow hover:bg-red-500 hover:text-white duration-300">
                  <Heart size={18} />
                </button>

                <span className="absolute bottom-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs">
                  Open Now
                </span>

              </div>

              <div className="p-5">

                <div className="flex justify-between items-center">

                  <h2 className="text-xl font-bold">
                    {restaurant.name}
                  </h2>

                  <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded-lg text-sm">

                    <Star size={14} fill="white" />

                    {restaurant.rating}

                  </div>

                </div>

                <p className="text-gray-500 mt-2">
                  {restaurant.cuisine}
                </p>

                <div className="flex items-center gap-2 mt-4 text-sm text-gray-600">
                  <Clock3 size={16} />
                  {restaurant.delivery}
                </div>

                <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                  <MapPin size={16} />
                  {restaurant.location}
                </div>

                <button className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl flex justify-center items-center gap-2 font-semibold duration-300">

                  View Menu

                  <ArrowRight size={18} />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Restaurant;