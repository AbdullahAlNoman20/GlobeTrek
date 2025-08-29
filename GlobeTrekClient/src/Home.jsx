import { NavLink } from "react-router-dom";
import Banner from "./Banner";
import Destination from "./Destination";
import Discounts from "./Discounts";
import NewsLetter from "./NewsLetter";
import { Helmet } from "react-helmet";

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50">
      <Helmet>
        <title>GlobeTrek: Home</title>
      </Helmet>
      <Banner></Banner>
      
      {/* Popular tour Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="hero min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse justify-center gap-12">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <img
                  src="https://i.ibb.co.com/rtJcSwL/DALL-E-2024-12-01-20-04-49-A-clean-and-professional-banner-image-for-a-Cox-s-Bazar-tour-package-prom.webp"
                  className="relative max-w-sm lg:max-w-md rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-300"
                  alt="Popular Tour"
                />
              </div>

              <div className="max-w-2xl">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight" data-aos="fade-right" data-aos-duration="2000">
                  Explore Our Most Popular Tours{" "}
                  <span className="text-4xl lg:text-6xl">✈️</span>
                </h1>
                <p className="py-8 text-lg text-gray-600 leading-relaxed">
                  Discover the best of global travel with our handpicked popular
                  tours, designed to offer unforgettable experiences. From
                  breathtaking landscapes and cultural landmarks to hidden local
                  treasures, each tour is carefully curated to showcase the
                  essence of your chosen destination.
                </p>
                <NavLink to="/packages">
                  <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                    View Details <i className="fa fa-arrow-circle-right ml-2"></i>
                  </button>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Selection Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="font-bold text-4xl lg:text-5xl text-gray-800" data-aos="zoom-in">
              Choose Your Dream Destination{" "}
              <span className="text-4xl lg:text-5xl">✨</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              The world is yours to explore—where will you go next? With GlobeTrek,
              you can easily choose from a vast array of breathtaking destinations
              tailored to your interests. Whether you're dreaming of serene beaches,
              vibrant cities, or remote mountain escapes, our platform offers
              detailed guides and real-time updates for each location.
            </p>
          </div>
        </div>
        <Destination></Destination>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6" data-aos="zoom-in">
              Why Choose GlobeTrek{" "}
              <span className="text-4xl lg:text-5xl">🌟</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              At GlobeTrek, we go beyond ordinary travel planning. Our platform
              combines virtual exploration, real-time updates, and personalized
              guidance to ensure every journey is seamless and memorable.
            </p>
          </div>

          {/* Enhanced Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="group" data-aos="fade-right" data-aos-duration="1000">
              <div className="card bg-gradient-to-br from-emerald-50 to-teal-100 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl overflow-hidden">
                <div className="card-body p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i className="fas fa-user-graduate text-2xl text-white"></i>
                  </div>
                  <h2 className="card-title text-2xl font-bold text-gray-800 mb-4">
                    Personalized Travel Experiences
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    At GlobeTrek, we understand that every traveler is unique.
                    That's why we offer tailored itineraries and personalized
                    recommendations based on your preferences.
                  </p>
                  <div className="card-actions justify-start mt-6">
                    <NavLink to="/packages">
                      <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                        Explore Now <i className="fa fa-arrow-circle-right ml-2"></i>
                      </button>
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="group" data-aos="zoom-in">
              <div className="card bg-gradient-to-br from-red-50 to-pink-100 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl overflow-hidden">
                <div className="card-body p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-red-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i className="fas fa-clock text-2xl text-white"></i>
                  </div>
                  <h2 className="card-title text-2xl font-bold text-gray-800 mb-4">
                    Real-Time Updates and Safety
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    With real-time travel information at your fingertips,
                    GlobeTrek keeps you informed of the latest updates, from
                    weather conditions and local events to safety alerts.
                  </p>
                  <div className="card-actions justify-start mt-6">
                    <NavLink to="/packages">
                      <button className="btn bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white border-0 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                        Explore Now <i className="fa fa-arrow-circle-right ml-2"></i>
                      </button>
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="group" data-aos="fade-left" data-aos-duration="1000">
              <div className="card bg-gradient-to-br from-yellow-50 to-orange-100 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl overflow-hidden">
                <div className="card-body p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i className="fa fa-internet-explorer text-2xl text-white"></i>
                  </div>
                  <h2 className="card-title text-2xl font-bold text-gray-800 mb-4">
                    Immersive Virtual Exploration
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    GlobeTrek offers more than just travel planning—experience
                    destinations through immersive virtual tours before you even
                    pack your bags.
                  </p>
                  <div className="card-actions justify-start mt-6">
                    <NavLink to="/packages">
                      <button className="btn bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white border-0 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                        Explore Now <i className="fa fa-arrow-circle-right ml-2"></i>
                      </button>
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discounts Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6 mb-16">
            <h1 className="font-bold text-4xl lg:text-5xl text-gray-800" data-aos="zoom-in">
              Exclusive Discounts on Your Next Adventure{" "}
              <span className="text-4xl lg:text-5xl">🎉</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Don't miss out on incredible savings with GlobeTrek's running
              discounts! Whether you're planning a spontaneous getaway or a
              carefully curated trip, our exclusive deals offer unbeatable value on
              top destinations and popular tours.
            </p>
          </div>
          <Discounts></Discounts>
        </div>
      </section>

      {/* News Letter Section */}
      <NewsLetter></NewsLetter>

      {/* Enhanced Mobile App Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <p className="text-sm font-medium tracking-widest uppercase text-emerald-400 mb-4">
                🌟 GlobeTrek Now Available on Google Play Store and App Store
              </p>
              <h1 className="text-3xl lg:text-5xl font-bold leading-tight mb-6">
                Download GlobeTrek Mobile App For Better Experience
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
                Get instant access to virtual tours, real-time updates, and exclusive travel deals right from your mobile device. Available for both Android and iOS.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="fill-current w-8 h-8">
                  <path d="M 5.4160156 2.328125 L 12.935547 10.158203 C 13.132547 10.363203 13.45925 10.363203 13.65625 10.158203 L 15.179688 8.5742188 C 15.405688 8.3392188 15.354312 7.956875 15.070312 7.796875 C 11.137313 5.571875 6.2620156 2.811125 5.4160156 2.328125 z M 3.140625 2.8476562 C 3.055625 3.0456562 3 3.2629063 3 3.5039062 L 3 20.591797 C 3 20.788797 3.044375 20.970625 3.109375 21.140625 L 11.576172 12.324219 C 11.762172 12.131219 11.762172 11.826813 11.576172 11.632812 L 3.140625 2.8476562 z M 17.443359 9.2578125 C 17.335484 9.2729375 17.233297 9.32375 17.154297 9.40625 L 15.015625 11.632812 C 14.829625 11.825812 14.829625 12.130219 15.015625 12.324219 L 17.134766 14.529297 C 17.292766 14.694297 17.546141 14.729188 17.744141 14.617188 C 19.227141 13.777188 20.226563 13.212891 20.226562 13.212891 C 20.725562 12.909891 21.007 12.443547 21 11.935547 C 20.992 11.439547 20.702609 10.981938 20.224609 10.710938 C 20.163609 10.676937 19.187672 10.124359 17.763672 9.3183594 C 17.664172 9.2623594 17.551234 9.2426875 17.443359 9.2578125 z M 13.296875 13.644531 C 13.165875 13.644531 13.034047 13.696328 12.935547 13.798828 L 5.4746094 21.566406 C 6.7566094 20.837406 11.328781 18.249578 15.050781 16.142578 C 15.334781 15.981578 15.386156 15.599281 15.160156 15.363281 L 13.65625 13.798828 C 13.55775 13.696328 13.427875 13.644531 13.296875 13.644531 z"></path>
                </svg>
                <span className="flex flex-col items-start ml-4 leading-none">
                  <span className="mb-1 text-xs opacity-80">GET IT ON</span>
                  <span className="font-semibold text-lg">Google Play</span>
                </span>
              </button>
              
              <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" className="fill-current w-8 h-8">
                  <path d="M 44.527344 34.75 C 43.449219 37.144531 42.929688 38.214844 41.542969 40.328125 C 39.601563 43.28125 36.863281 46.96875 33.480469 46.992188 C 30.46875 47.019531 29.691406 45.027344 25.601563 45.0625 C 21.515625 45.082031 20.664063 47.03125 17.648438 47 C 14.261719 46.96875 11.671875 43.648438 9.730469 40.699219 C 4.300781 32.429688 3.726563 22.734375 7.082031 17.578125 C 9.457031 13.921875 13.210938 11.773438 16.738281 11.773438 C 20.332031 11.773438 22.589844 13.746094 25.558594 13.746094 C 28.441406 13.746094 30.195313 11.769531 34.351563 11.769531 C 37.492188 11.769531 40.8125 13.480469 43.1875 16.433594 C 35.421875 20.691406 36.683594 31.78125 44.527344 34.75 Z M 31.195313 8.46875 C 32.707031 6.527344 33.855469 3.789063 33.4375 1 C 30.972656 1.167969 28.089844 2.742188 26.40625 4.78125 C 24.878906 6.640625 23.613281 9.398438 24.105469 12.066406 C 26.796875 12.152344 29.582031 10.546875 31.195313 8.46875 Z"></path>
                </svg>
                <span className="flex flex-col items-start ml-4 leading-none">
                  <span className="mb-1 text-xs opacity-80">Download on the</span>
                  <span className="font-semibold text-lg">App Store</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
