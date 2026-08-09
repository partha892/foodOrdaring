import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../../service/auth.service"; 

function RegisterForm() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [address, setAddress] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const userData = {
      name,
      email,
      phone,
      password,
      role,
      address,
    };

    try {
      const response = await registerUser(userData);

      console.log(response);

      if (!response.error) {
        //alert(response.message);

        // Clear Form
        setName("");
        setEmail("");
        setPhone("");
        setPassword("");
        setRole("customer");
        setAddress("");

        // Navigate to Login Page
        navigate("/auth/login");
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };    

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-orange-500">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Join FoodHub Today
        </p>

        {error && (
          <div className="mt-5 bg-red-100 text-red-600 p-3 rounded-lg text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 mt-6">

          {/* Name */}
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 font-medium">
              Phone
            </label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* Address */}
          <div>
            <label className="block mb-2 font-medium">
              Address
            </label>

            <textarea
              rows="3"
              placeholder="Enter your address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* Role */}
          <div>
            <label className="block mb-2 font-medium">
              Role
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="customer">Customer</option>
              <option value="restaurant">restaurant</option>
              <option value="admin">admin</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition disabled:bg-orange-300"
          >
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="text-center text-sm">
            Already have an account?
            <span
              onClick={() => navigate("/auth/login")}
              className="text-orange-500 ml-1 cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
}

export default RegisterForm;