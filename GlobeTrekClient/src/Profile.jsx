
import { Helmet } from "react-helmet";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./Providers/AuthProvider";
import { toast } from "react-toastify";

const Profile = () => {
  const { logOut, person } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully!");
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        toast.error("Logout failed. Please try again.");
      });
  };

  const navItems = [
    {
      path: "/profile",
      icon: "fa fa-user-circle",
      label: "Profile",
      description: "View and edit your profile"
    },
    {
      path: "/profile/myPackage",
      icon: "fa fa-list",
      label: "My Packages",
      description: "Manage your travel packages"
    },
    {
      path: "/profile/addPackage",
      icon: "fa fa-plus",
      label: "Add Package",
      description: "Create new travel packages"
    },
    {
      path: "/profile/allUser",
      icon: "fa fa-users",
      label: "All Users",
      description: "View registered users"
    },
    {
      path: "/profile/guid",
      icon: "fa fa-map-marker",
      label: "Tour Guides",
      description: "Manage tour guides"
    }
  ];

  // Check if we're on a specific route that needs custom content
  const isMyPackageRoute = location.pathname === "/profile/myPackage";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Helmet>
        <title>GlobeTrek: Profile</title>
      </Helmet>

      <div className="flex flex-col lg:flex-row">
        {/* Enhanced Sidebar */}
        <div className="w-full lg:w-80 bg-gradient-to-b from-emerald-600 to-teal-600 text-white shadow-xl">
          {/* User Info Header */}
          <div className="p-6 border-b border-emerald-500/30">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full flex items-center justify-center">
                <i className="fa fa-user text-2xl text-white"></i>
              </div>
              <div>
                <h3 className="font-semibold text-lg">{person?.displayName || person?.name || "User"}</h3>
                <p className="text-emerald-100 text-sm">{person?.email || "user@example.com"}</p>
                <span className="inline-block px-3 py-1 bg-emerald-500/20 rounded-full text-xs font-medium mt-1">
                  {person?.role || "Traveler"}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="p-6">
            <nav className="space-y-2">
              {navItems.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-white/20 text-white shadow-lg"
                        : "text-emerald-100 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    "bg-white/20 group-hover:bg-white/30"
                  }`}>
                    <i className={`${item.icon} text-lg`}></i>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-emerald-200/70">{item.description}</div>
                  </div>
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Logout Section */}
          <div className="p-6 border-t border-emerald-500/30 mt-auto">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-100 hover:text-white rounded-xl transition-all duration-200 border border-red-400/30 hover:border-red-400/50"
            >
              <i className="fa fa-sign-out text-lg"></i>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6 lg:p-8">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 min-h-[calc(100vh-3rem)]">
            {isMyPackageRoute ? (
              <div className="p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="fa fa-list text-3xl text-emerald-600"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">My Packages</h2>
                  <p className="text-gray-600 mb-8">Manage and view all your travel packages in one place</p>
                  
                  {/* Placeholder content */}
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
                    <div className="text-center">
                      <i className="fa fa-plane text-4xl text-emerald-400 mb-4"></i>
                      <h3 className="text-lg font-semibold text-gray-700 mb-2">No Packages Yet</h3>
                      <p className="text-gray-600 mb-6">Start your journey by creating your first travel package</p>
                      <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                        <i className="fa fa-plus mr-2"></i>
                        Create Package
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Outlet />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
