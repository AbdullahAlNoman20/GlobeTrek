import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./Providers/AuthProvider";
import { ToastContainer, toast } from "react-toastify";

const Nav = () => {
  const { person, logOut } = useContext(AuthContext);

  // Sign Out
  const handleSignOut = () => {
    logOut()
      .then((result) => {
        toast.warn("Logout Successfully");
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const navOptions = (
    <>
      <NavLink to="/" className="nav-link">
        <li className="hover:scale-105 transition-transform duration-200">
          <a className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-200">
            <i className="fa fa-home text-lg"></i> 
            <span className="hidden sm:inline">Home</span>
          </a>
        </li>
      </NavLink>
      <NavLink to="/packages" className="nav-link">
        <li className="hover:scale-105 transition-transform duration-200">
          <a className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-200">
            <i className="fa fa-map text-lg"></i> 
            <span className="hidden sm:inline">Packages</span>
          </a>
        </li>
      </NavLink>
      <NavLink to="/testimonial" className="nav-link">
        <li className="hover:scale-105 transition-transform duration-200">
          <a className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-200">
            <i className="fas fa-user-check text-lg"></i> 
            <span className="hidden sm:inline">About Us</span>
          </a>
        </li>
      </NavLink>

      {person && (
        <>
          <NavLink to="/profile" className="nav-link">
            <li className="hover:scale-105 transition-transform duration-200">
              <a className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-200">
                <i className="fa fa-user-circle text-lg"></i> 
                <span className="hidden sm:inline">Profile</span>
              </a>
            </li>
          </NavLink>
        </>
      )}

      {person && (
        <>
          <NavLink to="/My_Card" className="nav-link">
            <li className="hover:scale-105 transition-transform duration-200">
              <a className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-200">
                <i className="fa fa-shopping-bag text-lg"></i> 
                <span className="hidden sm:inline">My Card</span>
              </a>
            </li>
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 shadow-lg sticky top-0 z-50">
      <ToastContainer />
      <section>
        <div className="navbar max-w-7xl mx-auto px-4">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden text-white hover:bg-white/20"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-white/95 backdrop-blur-sm rounded-xl z-[1] mt-3 w-64 p-4 shadow-2xl border border-white/20"
              >
                {navOptions}
              </ul>
            </div>
            <a className="text-2xl lg:text-3xl font-bold text-white flex items-center gap-2 hover:scale-105 transition-transform duration-200">
              <i className="fa fa-rocket text-3xl lg:text-4xl text-yellow-300"></i> 
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                GlobeTrek
              </span>
            </a>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 text-white">{navOptions}</ul>
          </div>
          <div className="navbar-end">
            {person ? (
              <div className="flex items-center gap-3">
                <div className="hidden lg:flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full flex items-center justify-center">
                    <i className="fa fa-user text-white text-sm"></i>
                  </div>
                  <span className="text-white font-semibold">{person.displayName || person.name}</span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="btn bg-white/20 hover:bg-white/30 text-white border-white/30 hover:border-white/50 transition-all duration-200"
                >
                  <i className="fa fa-sign-out mr-2"></i> 
                  <span className="hidden sm:inline">LogOut</span>
                </button>
              </div>
            ) : (
              <NavLink to="/login">
                <button className="btn bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  <i className="fa fa-sign-in mr-2"></i> 
                  <span className="hidden sm:inline">Login</span>
                </button>
              </NavLink>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Nav;
