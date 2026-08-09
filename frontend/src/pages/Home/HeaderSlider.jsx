import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  ShoppingBag,
} from "lucide-react";

function HeaderSlider() {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600",
      title: "Delicious Food Delivered To Your Door",
      subtitle:
        "Order from your favorite restaurants anytime, anywhere.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600",
      title: "Hot & Fresh Pizza Everyday",
      subtitle:
        "Enjoy crispy pizzas with exciting offers and lightning-fast delivery.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600",
      title: "Juicy Burgers You'll Love",
      subtitle:
        "Taste handcrafted burgers made with premium ingredients.",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section className="relative w-full h-[90vh] overflow-hidden">

      {/* Images */}

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 duration-700 transition-opacity ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60"></div>
        </div>
      ))}

      {/* Content */}

      <div className="absolute inset-0 flex items-center">

        <div className="max-w-7xl mx-auto px-6 w-full">

          <div className="max-w-2xl text-white">

            <span className="bg-orange-500 px-5 py-2 rounded-full text-sm font-semibold">
              🍔 Best Food In Town
            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
              {slides[current].title}
            </h1>

            <p className="text-lg text-gray-200 mt-6">
              {slides[current].subtitle}
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <button className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl flex items-center gap-2 font-semibold duration-300">

                <ShoppingBag />

                Order Now

              </button>

              <button className="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-xl flex items-center gap-2 font-semibold duration-300">

                <Search />

                Explore Menu

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Previous */}

      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-lg p-4 rounded-full text-white hover:bg-orange-500 duration-300"
      >
        <ChevronLeft size={30} />
      </button>

      {/* Next */}

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-lg p-4 rounded-full text-white hover:bg-orange-500 duration-300"
      >
        <ChevronRight size={30} />
      </button>

      {/* Dots */}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">

        {slides.map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full duration-300 ${
              current === index
                ? "bg-orange-500 w-10"
                : "bg-white w-3"
            }`}
          ></button>

        ))}

      </div>

      {/* Floating Stats */}

      <div className="hidden lg:flex absolute bottom-10 right-10 gap-6">

        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 text-white">

          <h2 className="text-3xl font-bold">
            500+
          </h2>

          <p>Restaurants</p>

        </div>

        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 text-white">

          <h2 className="text-3xl font-bold">
            10K+
          </h2>

          <p>Happy Customers</p>

        </div>

        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 text-white">

          <h2 className="text-3xl font-bold">
            30 min
          </h2>

          <p>Average Delivery</p>

        </div>

      </div>

    </section>
  );
}

export default HeaderSlider;