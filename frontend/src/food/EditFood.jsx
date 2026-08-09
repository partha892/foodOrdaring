import React, { useState } from "react";

function EditFood() {
  const [food, setFood] = useState({
    name: "Cheese Burger",
    category: "Burger",
    price: 199,
    prepTime: "20 mins",
    description:
      "Delicious chicken burger with fresh vegetables.",
    ingredients:
      "Chicken, Cheese, Tomato, Onion",
    available: true,
    featured: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFood({
      ...food,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <h1 className="text-4xl font-bold mb-8">
          Edit Food
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label>Food Name</label>

            <input
              name="name"
              value={food.name}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 mt-2"
            />

          </div>

          <div>

            <label>Category</label>

            <select
              name="category"
              value={food.category}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 mt-2"
            >

              <option>Burger</option>
              <option>Pizza</option>
              <option>Chinese</option>
              <option>Biryani</option>

            </select>

          </div>

          <div>

            <label>Price</label>

            <input
              name="price"
              value={food.price}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 mt-2"
            />

          </div>

          <div>

            <label>Preparation Time</label>

            <input
              name="prepTime"
              value={food.prepTime}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 mt-2"
            />

          </div>

        </div>

        <div className="mt-6">

          <label>Description</label>

          <textarea
            rows="4"
            name="description"
            value={food.description}
            onChange={handleChange}
            className="w-full border rounded-xl p-4 mt-2"
          />

        </div>

        <div className="mt-6">

          <label>Ingredients</label>

          <textarea
            rows="3"
            name="ingredients"
            value={food.ingredients}
            onChange={handleChange}
            className="w-full border rounded-xl p-4 mt-2"
          />

        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <label className="flex gap-3">

            <input
              type="checkbox"
              name="available"
              checked={food.available}
              onChange={handleChange}
            />

            Available

          </label>

          <label className="flex gap-3">

            <input
              type="checkbox"
              name="featured"
              checked={food.featured}
              onChange={handleChange}
            />

            Featured

          </label>

        </div>

        <div className="flex gap-4 mt-10">

          <button className="flex-1 bg-gray-200 py-4 rounded-xl">
            Cancel
          </button>

          <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl">
            Update Food
          </button>

          <button className="bg-red-500 hover:bg-red-600 text-white px-8 rounded-xl">
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default EditFood;