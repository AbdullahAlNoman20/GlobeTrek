import { Helmet } from "react-helmet";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const My_Card = () => {
  const [bookedPackages] = useState([
    {
      id: 1,
      name: "Sajek Valley – Heaven Above the Clouds",
      category: "Adventure",
      image: "https://i.ibb.co.com/FBCKtdV/DALL-E-2024-12-01-20-59-21-A-professional-banner-image-for-a-Sajek-Valley-tour-package-in-Bangladesh.webp",
      price: 500,
      originalPrice: 700,
      discount: 29,
      duration: "3 Days",
      location: "Sajek Valley, Bangladesh",
      status: "Confirmed"
    },
    {
      id: 2,
      name: "Explore the Serenity of Cox's Bazar – A Perfect Beach Getaway",
      category: "Beach & Relaxation",
      image: "https://i.ibb.co.com/rtJcSwL/DALL-E-2024-12-01-20-04-49-A-clean-and-professional-banner-image-for-a-Cox-s-Bazar-tour-package-prom.webp",
      price: 2000,
      originalPrice: 2500,
      discount: 20,
      duration: "5 Days",
      location: "Cox's Bazar, Bangladesh",
      status: "Pending"
    }
  ]);

  const totalAmount = bookedPackages.reduce((sum, pkg) => sum + pkg.price, 0);
  const totalSavings = bookedPackages.reduce((sum, pkg) => sum + (pkg.originalPrice - pkg.price), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <Helmet>
        <title>GlobeTrek: My Bookings</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Bookings</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manage your travel packages and keep track of your upcoming adventures
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                <i className="fa fa-suitcase text-white text-xl"></i>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-800">{bookedPackages.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                <i className="fa fa-dollar-sign text-white text-xl"></i>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-800">${totalAmount}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <i className="fa fa-piggy-bank text-white text-xl"></i>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Savings</p>
                <p className="text-2xl font-bold text-gray-800">${totalSavings}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">Your Booked Packages</h2>
            <p className="text-gray-600">Manage and view your travel bookings</p>
          </div>

          <div className="divide-y divide-gray-100">
            {bookedPackages.map((pkg, index) => (
              <div key={pkg.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Package Image */}
                  <div className="relative flex-shrink-0">
                    <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    {pkg.discount > 0 && (
                      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        -{pkg.discount}%
                      </div>
                    )}
                  </div>

                  {/* Package Details */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-gray-800 leading-tight">
                          {pkg.name}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                            <i className="fa fa-map-marker text-xs"></i>
                            {pkg.location}
                          </span>
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            <i className="fa fa-clock text-xs"></i>
                            {pkg.duration}
                          </span>
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                            <i className="fa fa-tag text-xs"></i>
                            {pkg.category}
                          </span>
                        </div>
                      </div>

                      <div className="text-right space-y-2">
                        <div className="text-3xl font-bold text-emerald-600">${pkg.price}</div>
                        {pkg.originalPrice > pkg.price && (
                          <div className="text-lg text-gray-400 line-through">${pkg.originalPrice}</div>
                        )}
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                          pkg.status === 'Confirmed' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          <i className={`fa ${pkg.status === 'Confirmed' ? 'fa-check-circle' : 'fa-clock'} text-xs`}></i>
                          {pkg.status}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <button className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-colors duration-200 font-medium">
                        <i className="fa fa-trash text-sm"></i>
                        Remove
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-colors duration-200 font-medium">
                        <i className="fa fa-heart text-sm"></i>
                        Add to Favorites
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl transition-colors duration-200 font-medium">
                        <i className="fa fa-eye text-sm"></i>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary and Actions */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 border-t border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-gray-800">
                  Total Amount: <span className="text-emerald-600">${totalAmount}</span>
                </div>
                <div className="text-sm text-gray-600">
                  Total Savings: <span className="text-green-600 font-medium">${totalSavings}</span> • No hidden charges
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <NavLink to="/">
                  <button className="btn btn-outline border-gray-300 text-gray-600 hover:bg-gray-50 px-6 py-3 rounded-xl transition-all duration-200">
                    <i className="fa fa-arrow-left mr-2"></i>
                    Back to Home
                  </button>
                </NavLink>
                
                <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  <i className="fa fa-credit-card mr-2"></i>
                  Book the Spot
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Empty State (when no bookings) */}
        {bookedPackages.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fa fa-suitcase text-3xl text-emerald-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No Bookings Yet</h3>
            <p className="text-gray-600 mb-8">Start your journey by exploring our amazing travel packages</p>
            <NavLink to="/packages">
              <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                <i className="fa fa-search mr-2"></i>
                Explore Packages
              </button>
            </NavLink>
          </div>
        )}
      </div>
    </div>
  );
};

export default My_Card;
