import React from "react";
import { ArrowRight } from "lucide-react";

function FoodCategory() {
  const categories = [
    {
      id: 1,
      name: "Pizza",
      image: "https://img.icons8.com/color/96/pizza.png",
      items: "120+ Items",
      color: "from-red-100 to-orange-100",
    },
    {
      id: 2,
      name: "Burger",
      image: "https://img.icons8.com/color/96/hamburger.png",
      items: "90+ Items",
      color: "from-yellow-100 to-orange-100",
    },
    {
      id: 3,
      name: "Biryani",
      image: "https://img.icons8.com/color/96/rice-bowl.png",
      items: "70+ Items",
      color: "from-orange-100 to-red-100",
    },
    {
      id: 4,
      name: "Chicken",
      image: "https://img.icons8.com/color/96/roast-chicken.png",
      items: "80+ Items",
      color: "from-red-100 to-pink-100",
    },
    {
      id: 5,
      name: "Pasta",
      image: "https://img.icons8.com/color/96/spaghetti.png",
      items: "60+ Items",
      color: "from-yellow-100 to-amber-100",
    },
    {
      id: 6,
      name: "Dessert",
      image: "https://img.icons8.com/color/96/cake.png",
      items: "50+ Items",
      color: "from-pink-100 to-rose-100",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-semibold">
            🍽️ Browse Categories
          </span>

          <h1 className="text-5xl font-extrabold mt-6">
            Choose Your Favorite Food
          </h1>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto text-lg">
            Explore hundreds of delicious dishes from top restaurants near you.
          </p>

        </div>

        {/* Categories */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {categories.map((category) => (

            <div
              key={category.id}
              className="group cursor-pointer"
            >

              <div
                className={`relative bg-gradient-to-br ${category.color} rounded-3xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500`}
              >

                {/* Popular Badge */}

                <span className="absolute top-4 right-4 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                  Popular
                </span>

                {/* Image */}

                <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition duration-500">

                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-20 h-20"
                  />

                </div>

                {/* Content */}

                <div className="text-center mt-6">

                  <h2 className="text-2xl font-bold">
                    {category.name}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    {category.items}
                  </p>

                  <button className="mt-5 inline-flex items-center gap-2 text-orange-600 font-semibold group-hover:gap-3 duration-300">

                    Explore

                    <ArrowRight size={18} />

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FoodCategory;