import React from "react";
import { Heart, Star, ShoppingCart, Clock3 } from "lucide-react";

function PopularFood() {
  const foods = [
    {
      id: 1,
      name: "Cheese Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      category: "Burger",
      price: 249,
      oldPrice: 349,
      rating: 4.8,
      time: "20 min",
      offer: "20% OFF",
    },
    {
      id: 2,
      name: "Chicken Pizza",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
      category: "Pizza",
      price: 499,
      oldPrice: 699,
      rating: 4.9,
      time: "30 min",
      offer: "30% OFF",
    },
    {
      id: 3,
      name: "Chicken Biryani",
      image:
        "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=800",
      category: "Biryani",
      price: 299,
      oldPrice: 399,
      rating: 4.7,
      time: "25 min",
      offer: "25% OFF",
    },
    {
      id: 4,
      name: "Pasta Alfredo",
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
      category: "Pasta",
      price: 279,
      oldPrice: 379,
      rating: 4.6,
      time: "18 min",
      offer: "15% OFF",
    },
    {
      id: 5,
      name: "French Fries",
      image:
        "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800",
      category: "Snacks",
      price: 149,
      oldPrice: 199,
      rating: 4.5,
      time: "15 min",
      offer: "10% OFF",
    },
    {
      id: 6,
      name: "Chocolate Cake",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
      category: "Dessert",
      price: 199,
      oldPrice: 299,
      rating: 4.9,
      time: "20 min",
      offer: "35% OFF",
    },
    {
      id: 7,
      name: "Cold Coffee",
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
      category: "Drinks",
      price: 129,
      oldPrice: 179,
      rating: 4.8,
      time: "10 min",
      offer: "15% OFF",
    },
    {
      id: 8,
      name: "Veg Momos",
      image:
        "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=800",
      category: "Momos",
      price: 179,
      oldPrice: 249,
      rating: 4.7,
      time: "18 min",
      offer: "20% OFF",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-14">

          <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-semibold">
            🔥 Trending Foods
          </span>

          <h1 className="text-5xl font-bold mt-5">
            Most Popular Dishes
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Discover our best-selling dishes prepared with fresh
            ingredients and delivered straight to your doorstep.
          </p>

        </div>

        {/* Food Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {foods.map((food) => (

            <div
              key={food.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-500 group"
            >

              {/* Image */}

              <div className="relative overflow-hidden">

                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-64 object-cover group-hover:scale-110 duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent"></div>

                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  {food.offer}
                </span>

                <button className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-red-500 hover:text-white duration-300">
                  <Heart size={18} />
                </button>

                <span className="absolute bottom-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs">
                  {food.category}
                </span>

              </div>

              {/* Content */}

              <div className="p-5">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-xl font-bold">
                      {food.name}
                    </h2>

                    <div className="flex items-center gap-2 mt-2">

                      <span className="text-2xl font-bold text-orange-500">
                        ₹{food.price}
                      </span>

                      <span className="text-gray-400 line-through">
                        ₹{food.oldPrice}
                      </span>

                    </div>

                  </div>

                  <div className="bg-green-600 text-white px-2 py-1 rounded-lg flex items-center gap-1 text-sm">

                    <Star size={14} fill="white" />

                    {food.rating}

                  </div>

                </div>

                <div className="flex items-center gap-2 mt-4 text-gray-600 text-sm">

                  <Clock3 size={16} />

                  Ready in {food.time}

                </div>

                <button className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 duration-300">

                  <ShoppingCart size={18} />

                  Add To Cart

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default PopularFood;