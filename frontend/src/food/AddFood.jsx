import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addFood } from "../../service/food.service";



function AddFood() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const userData = {
      name,
      description,
      category,
      price,
      available,
    };
    try{

    const foodRes = await addFood(userData
    )
    console.log(foodRes)

    if (!response.error) {
        //alert(response.message);

        // Clear Form
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
        setAvailable("");
        

        // Navigate to Login Page
        navigate("/auth/login");
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.message || "Food Add  Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-6">

  {/* Food Name */}
  <div>
    <label className="block font-semibold mb-2">
      Food Name
    </label>
    <input
      type="text"
      name="name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Enter food name"
      required
      className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-orange-500"
    />
  </div>

  {/* Description */}
  <div>
    <label className="block font-semibold mb-2">
      Description
    </label>
    <textarea
      rows="4"
      name="description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      placeholder="Food description"
      className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-orange-500"
    />
  </div>

  {/* Category */}
  <div>
    <label className="block font-semibold mb-2">
      Category
    </label>
    <select
      name="category"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-orange-500"
    >
      <option value="">Select Category</option>
      <option value="Burger">Burger</option>
      <option value="Pizza">Pizza</option>
      <option value="Biryani">Biryani</option>
      <option value="Chinese">Chinese</option>
      <option value="Dessert">Dessert</option>
      <option value="Drinks">Drinks</option>
    </select>
  </div>

  {/* Price */}
  <div>
    <label className="block font-semibold mb-2">
      Price
    </label>
    <input
      type="number"
      name="price"
      value={price}
      onChange={(e) => setPrice(e.target.value)}
      placeholder="Enter price"
      className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-orange-500"
    />
  </div>

  {/* Available */}
  <div className="flex items-center gap-3">
    <input
      type="checkbox"
      checked={available}
      onChange={(e) => setAvailable(e.target.checked)}
      className="w-5 h-5"
    />
    <label className="font-semibold">
      Available
    </label>
  </div>

  {/* Error */}
  {error && (
    <p className="text-red-500">{error}</p>
  )}

  {/* Submit */}
  <button
    type="submit"
    disabled={loading}
    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold"
  >
    {loading ? "Adding..." : "Add Food"}
  </button>

</form>
    </div>
  );
}

export default AddFood;