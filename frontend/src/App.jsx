import React from 'react'
import Navbar from './components/navbar/Navbar.jsx'
import Footer from './components/footer/Footer.jsx'
import { Route, Routes } from "react-router-dom";
import NotFound from './pages/NotFound/NotFound.jsx'
import Home from './pages/Home/Home.jsx'
import About from './pages/About/About.jsx'

import RegisterForm from './pages/Auth/RegisterForm.jsx'
import LoginForm from './pages/Auth/LoginForm.jsx'
import Cart from './pages/Cart/Cart.jsx'
import Profile from './pages/Auth/Profile.jsx';
import AllRestaurants from './restaurant/AllRestaurants.jsx';
import RestaurantDetails from './restaurant/RestaurantDetail.jsx';
import AddFood from './food/AddFood.jsx';
import EditFood from './food/EditFood.jsx';
import FoodDetails from './food/FoodDetails.jsx';
import MyOrders from './components/orders/MyOrders.jsx';
import OrderDetails from './components/orders/OrderDetails.jsx';
import RestaurantDashboard from './restaurant/RestaurantDashboard.jsx';


function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />


        <Route path="*" element={<NotFound />} />


        <Route path="/auth">
          <Route path="register" element={<RegisterForm />} />
          <Route path="login" element={<LoginForm />} />
          <Route path="profile" element={<Profile />} />
          <Route path="myorders" element={<MyOrders />} />
          <Route path="orderdetails" element={<OrderDetails />} />
        </Route>


        <Route path="/restaurant">
          <Route path="menu" element={<AllRestaurants />} />
          <Route path="restaurantdetails" element={<RestaurantDetails />} />
          <Route path="dashboard" element={<RestaurantDashboard />} />
        </Route>

        <Route path="/food">
          <Route path="addfood" element={<AddFood />} />
          <Route path="editfood" element={<EditFood />} />
          <Route path="detailsfood" element={<FoodDetails />} />
        </Route>




      </Routes>
      <Footer />
    </div>
  )
}

export default App