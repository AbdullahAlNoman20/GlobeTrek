import { useContext } from "react";
import { AuthContext } from "./Providers/AuthProvider";

const UserProfile = () => {
    const { person } = useContext(AuthContext);
    
    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">My Profile</h1>
                <p className="text-gray-600">Manage your account settings and preferences</p>
            </div>

            {/* Profile Card */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 mb-8 border border-emerald-100">
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                    {/* Profile Image */}
                    <div className="relative">
                        <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden ring-4 ring-emerald-200 shadow-lg">
                            <img
                                src="https://i.ibb.co.com/Hh8Xbt8/DALL-E-2024-12-01-19-51-40-A-modern-and-vibrant-logo-design-for-a-travel-agency-named-Globe-Trek-bas.webp"
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <button className="absolute bottom-2 right-2 w-8 h-8 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-lg">
                            <i className="fa fa-camera text-sm"></i>
                        </button>
                    </div>

                    {/* Profile Info */}
                    <div className="flex-1 text-center lg:text-left">
                        <div className="mb-6">
                            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
                                {person?.displayName || person?.name || "User Name"}
                            </h2>
                            <p className="text-emerald-600 font-medium mb-1">
                                {person?.email || "user@example.com"}
                            </p>
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                                <i className="fa fa-star text-yellow-500"></i>
                                {person?.role || "Traveler"}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                <div className="text-2xl font-bold text-emerald-600">12</div>
                                <div className="text-sm text-gray-600">Trips Taken</div>
                            </div>
                            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                <div className="text-2xl font-bold text-blue-600">8</div>
                                <div className="text-sm text-gray-600">Countries</div>
                            </div>
                            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                <div className="text-2xl font-bold text-purple-600">156</div>
                                <div className="text-sm text-gray-600">Days Traveling</div>
                            </div>
                            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                <div className="text-2xl font-bold text-orange-600">4.9</div>
                                <div className="text-sm text-gray-600">Rating</div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                            <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                                <i className="fa fa-edit mr-2"></i>
                                Edit Profile
                            </button>
                            <button className="btn btn-outline border-emerald-300 text-emerald-600 hover:bg-emerald-50 px-6 py-3 rounded-xl transition-all duration-200">
                                <i className="fa fa-share mr-2"></i>
                                Share Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Tabs */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="border-b border-gray-200">
                    <div className="flex flex-wrap">
                        <button className="flex-1 px-6 py-4 text-center bg-emerald-500 text-white font-medium transition-all duration-200 hover:bg-emerald-600">
                            <i className="fa fa-user mr-2"></i>
                            Personal Info
                        </button>
                        <button className="flex-1 px-6 py-4 text-center bg-gray-50 text-gray-600 font-medium transition-all duration-200 hover:bg-gray-100 hover:text-gray-800">
                            <i className="fa fa-trophy mr-2"></i>
                            Achievements
                        </button>
                        <button className="flex-1 px-6 py-4 text-center bg-gray-50 text-gray-600 font-medium transition-all duration-200 hover:bg-gray-100 hover:text-gray-800">
                            <i className="fa fa-robot mr-2"></i>
                            AI Assistant
                        </button>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="p-8">
                    {/* Personal Info Tab */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h3>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input 
                                    type="text" 
                                    value={person?.displayName || person?.name || ""} 
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input 
                                    type="email" 
                                    value={person?.email || ""} 
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                <input 
                                    type="tel" 
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                                    placeholder="Enter your phone number"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                <input 
                                    type="text" 
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                                    placeholder="Enter your location"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                                <i className="fa fa-save mr-2"></i>
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Connect With Me</h3>
                <div className="flex flex-wrap gap-4">
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-all duration-200">
                        <i className="fab fa-facebook text-xl"></i>
                        <span>Facebook</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-400 rounded-xl transition-all duration-200">
                        <i className="fab fa-twitter text-xl"></i>
                        <span>Twitter</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-pink-50 hover:bg-pink-100 text-pink-600 rounded-xl transition-all duration-200">
                        <i className="fab fa-instagram text-xl"></i>
                        <span>Instagram</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl transition-all duration-200">
                        <i className="fab fa-linkedin text-xl"></i>
                        <span>LinkedIn</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;