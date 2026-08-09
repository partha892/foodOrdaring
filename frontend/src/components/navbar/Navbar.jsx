import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menu, setMenu] = useState("Home");

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link to="/">
          <img
            src="https://img.icons8.com/fluency/48/hamburger.png"
            alt="logo"
            className="w-10 h-10"
          />
        </Link>
        <Link to="/"> <h1 className="text-2xl font-bold text-orange-500">
          Food<span className="text-black">Hub</span>
        </h1>
        </Link>
      </div>

      {/* Menu */}
      <ul className="flex items-center gap-8 text-gray-700 font-medium">
        <li
          onClick={() => setMenu("Home")}
          className={`cursor-pointer ${menu === "Home" ? "text-orange-500 font-bold" : ""
            }`}
        >
          <Link to="/">Home</Link>
        </li>

        <li
          onClick={() => setMenu("Menu")}
          className={`cursor-pointer ${menu === "Menu" ? "text-orange-500 font-bold" : ""
            }`}
        >
          <Link to="/restaurant/menu">Menu</Link>
        </li>

        <li
          onClick={() => setMenu("About")}
          className={`cursor-pointer ${menu === "About" ? "text-orange-500 font-bold" : ""
            }`}
        >
          <Link to="/about">About</Link>
        </li>
      </ul>

      {/* Icons */}
      <div className="flex items-center gap-5">
        <Link to="/cart">  <img
          src="https://img.icons8.com/ios-filled/50/shopping-cart.png"
          alt="cart"
          className="w-6 h-6 cursor-pointer"
        /> </Link>

        <Link to="/auth/profile">  <img
          src="https://img.icons8.com/ios-filled/50/user-male-circle.png"
          alt="user"
          className="w-7 h-7 cursor-pointer"
        />
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;