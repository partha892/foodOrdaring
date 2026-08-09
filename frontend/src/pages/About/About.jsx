import React from "react";
import {
  UtensilsCrossed,
  Truck,
  Star,
  Users,
  ChefHat,
  ShieldCheck,
} from "lucide-react";

function About() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}

      <section className="bg-orange-500 text-white py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold">
            About FoodExpress
          </h1>

          <p className="mt-6 text-lg max-w-3xl mx-auto">
            FoodExpress is a modern online food ordering platform that
            connects customers with their favorite restaurants. Order
            delicious meals, track your orders in real-time, and enjoy
            fast delivery from the best restaurants in your city.
          </p>

        </div>

      </section>

      {/* About */}

      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200"
          alt=""
          className="rounded-3xl shadow-xl"
        />

        <div>

          <h2 className="text-4xl font-bold">
            Who We Are
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            We provide a seamless food ordering experience by bringing
            restaurants and customers together on one platform.
            Customers can browse restaurants, order food, make secure
            payments, and track deliveries in real time.
          </p>

          <p className="mt-5 text-gray-600 leading-8">
            Restaurant owners can manage menus, receive orders,
            monitor sales, and grow their business using an easy-to-use
            dashboard.
          </p>

        </div>

      </section>

      {/* Features */}

      <section className="bg-white py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-gray-100 rounded-2xl p-8 text-center shadow">

              <UtensilsCrossed
                size={50}
                className="mx-auto text-orange-500"
              />

              <h3 className="text-2xl font-bold mt-5">
                Delicious Food
              </h3>

              <p className="mt-3 text-gray-600">
                Hundreds of delicious meals from trusted restaurants.
              </p>

            </div>

            <div className="bg-gray-100 rounded-2xl p-8 text-center shadow">

              <Truck
                size={50}
                className="mx-auto text-orange-500"
              />

              <h3 className="text-2xl font-bold mt-5">
                Fast Delivery
              </h3>

              <p className="mt-3 text-gray-600">
                Real-time order tracking with quick doorstep delivery.
              </p>

            </div>

            <div className="bg-gray-100 rounded-2xl p-8 text-center shadow">

              <ShieldCheck
                size={50}
                className="mx-auto text-orange-500"
              />

              <h3 className="text-2xl font-bold mt-5">
                Secure Payment
              </h3>

              <p className="mt-3 text-gray-600">
                Safe and secure online payment options.
              </p>

            </div>

            <div className="bg-gray-100 rounded-2xl p-8 text-center shadow">

              <ChefHat
                size={50}
                className="mx-auto text-orange-500"
              />

              <h3 className="text-2xl font-bold mt-5">
                Top Restaurants
              </h3>

              <p className="mt-3 text-gray-600">
                Partnered with the best restaurants in your city.
              </p>

            </div>

            <div className="bg-gray-100 rounded-2xl p-8 text-center shadow">

              <Star
                size={50}
                className="mx-auto text-orange-500"
              />

              <h3 className="text-2xl font-bold mt-5">
                Best Ratings
              </h3>

              <p className="mt-3 text-gray-600">
                Thousands of positive customer reviews every day.
              </p>

            </div>

            <div className="bg-gray-100 rounded-2xl p-8 text-center shadow">

              <Users
                size={50}
                className="mx-auto text-orange-500"
              />

              <h3 className="text-2xl font-bold mt-5">
                Happy Customers
              </h3>

              <p className="mt-3 text-gray-600">
                Trusted by thousands of food lovers across the country.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="py-16">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white rounded-2xl shadow p-8 text-center">

              <h2 className="text-4xl font-bold text-orange-500">
                500+
              </h2>

              <p className="mt-3 text-gray-600">
                Restaurants
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow p-8 text-center">

              <h2 className="text-4xl font-bold text-orange-500">
                10K+
              </h2>

              <p className="mt-3 text-gray-600">
                Customers
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow p-8 text-center">

              <h2 className="text-4xl font-bold text-orange-500">
                50K+
              </h2>

              <p className="mt-3 text-gray-600">
                Orders Delivered
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow p-8 text-center">

              <h2 className="text-4xl font-bold text-orange-500">
                4.9★
              </h2>

              <p className="mt-3 text-gray-600">
                Customer Rating
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-orange-500 py-20 text-white">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Ready to Order Your Favorite Food?
          </h2>

          <p className="mt-5 text-lg">
            Explore restaurants, discover delicious meals, and enjoy
            fast delivery right to your doorstep.
          </p>

          <button className="mt-8 bg-white text-orange-500 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
            Explore Restaurants
          </button>

        </div>

      </section>

    </div>
  );
}

export default About;