const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <i className="fa fa-rocket text-3xl text-yellow-300"></i>
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                GlobeTrek
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your trusted companion for seamless, informed, and unforgettable travel adventures around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-200">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-200">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-200">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-200">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Home</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Packages</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Blog</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Virtual Tours</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Travel Planning</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Local Guides</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">Real-time Updates</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-300 transition-colors duration-200">24/7 Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <i className="fa fa-map-marker text-yellow-300"></i>
                <span className="text-gray-300">123 Travel Street, Adventure City</span>
              </div>
              <div className="flex items-center gap-3">
                <i className="fa fa-phone text-yellow-300"></i>
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <i className="fa fa-envelope text-yellow-300"></i>
                <span className="text-gray-300">info@globetrek.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-white mb-4">Stay Updated with GlobeTrek</h3>
            <p className="text-gray-300 mb-6">Get the latest travel deals and destination updates delivered to your inbox.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-300 transition-colors duration-200"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-300">
                Copyright © {new Date().getFullYear()} - All rights reserved by{" "}
                <span className="text-yellow-300 font-semibold">
                  GlobeTrek
                </span>
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
