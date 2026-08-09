import React from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Shield,
  Calendar,
  Pencil,
} from "lucide-react";

function Profile() {
  const user = {
    name: "Partha Pratim Bhukta",
    email: "partha@example.com",
    phone: "+91 9876543210",
    address: "Kolkata, West Bengal",
    role: "Restaurant Owner",
    joined: "12 Jan 2025",
    image: "https://i.pravatar.cc/300?img=12",
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl h-52 relative shadow-xl">
          <div className="absolute -bottom-16 left-8">
            <img
              src={user.image}
              alt="profile"
              className="w-36 h-36 rounded-full border-4 border-white object-cover shadow-lg"
            />
          </div>


        </div>

        {/* Card */}
        <div className="bg-white mt-20 rounded-3xl shadow-lg p-8">

          <div className="flex flex-col lg:flex-row justify-between gap-10">

            {/* Left */}
            <div className="flex-1">

              <h1 className="text-4xl font-bold text-slate-800">
                {user.name}
              </h1>

              <p className="text-orange-600 font-medium mt-2">
                {user.role}
              </p>

              <div className="mt-8 space-y-5">

                <div className="flex items-center gap-4">
                  <Mail className="text-orange-500" />
                  <span>{user.email}</span>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="text-orange-500" />
                  <span>{user.phone}</span>
                </div>

                <div className="flex items-center gap-4">
                  <MapPin className="text-orange-500" />
                  <span>{user.address}</span>
                </div>

                <div className="flex items-center gap-4">
                  <Shield className="text-orange-500" />
                  <span>{user.role}</span>
                </div>

                <div className="flex items-center gap-4">
                  <Calendar className="text-orange-500" />
                  <span>Joined {user.joined}</span>
                </div>

              </div>

            </div>

            {/* Right */}

            <div className="lg:w-96">

              <div className="grid grid-cols-2 gap-5">

                <div className="bg-orange-50 rounded-2xl p-6 text-center">
                  <h2 className="text-3xl font-bold text-orange-600">
                    18
                  </h2>
                  <p className="text-gray-600 mt-2">
                    Orders
                  </p>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6 text-center">
                  <h2 className="text-3xl font-bold text-blue-600">
                    25
                  </h2>
                  <p className="text-gray-600 mt-2">
                    Products
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;

