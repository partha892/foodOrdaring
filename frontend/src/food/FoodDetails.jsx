import React, { useState } from "react";
import {
  Star,
  Heart,
  Plus,
  Minus,
  ShoppingCart,
} from "lucide-react";

function FoodDetails() {
  const [qty, setQty] = useState(1);

  const food = {
    name: "Cheese Burger",
    restaurant: "Burger House",
    price: 199,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200",
    description:
      "A delicious burger with grilled chicken, cheese, lettuce, tomato and fresh sauce.",
    ingredients:
      "Chicken, Cheese, Tomato, Onion, Lettuce, Bun",
    nutrition: "650 kcal",
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-10">

        {/* Image */}

        <div>

          <img
            src={food.image}
            alt=""
            className="rounded-3xl shadow-xl w-full h-[500px] object-cover"
          />

        </div>

        {/* Details */}

        <div>

          <div className="flex justify-between">

            <h1 className="text-5xl font-bold">
              {food.name}
            </h1>


          </div>

          <p className="text-xl mt-3 text-gray-600">
            {food.restaurant}
          </p>

         

          <h2 className="text-4xl font-bold text-orange-600 mt-6">
            ₹{food.price}
          </h2>

          <p className="mt-6 text-gray-600 leading-7">
            {food.description}
          </p>

          <div className="mt-8">

            <h3 className="font-bold text-xl">
              Ingredients
            </h3>

            <p className="text-gray-600 mt-2">
              {food.ingredients}
            </p>

          </div>

          <div className="mt-6">

            <h3 className="font-bold text-xl">
              Nutrition
            </h3>

            <p>{food.nutrition}</p>

          </div>

          <div className="flex items-center gap-5 mt-10">

            <button
              onClick={() => qty > 1 && setQty(qty - 1)}
              className="bg-white shadow p-3 rounded-lg"
            >
              <Minus />
            </button>

            <span className="text-2xl font-bold">
              {qty}
            </span>

            <button
              onClick={() => setQty(qty + 1)}
              className="bg-white shadow p-3 rounded-lg"
            >
              <Plus />
            </button>

          </div>

          <button className="mt-10 bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl flex gap-3 items-center">

            <ShoppingCart />

            Add To Cart

          </button>

        </div>

      </div>

   

    </div>
  );
}

export default FoodDetails;