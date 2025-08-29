import { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import Search_Result from "./Search_Result";

const Banner = () => {
  const [season, setSeason] = useState("");

  // Search Data
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = () => {
    // Construct the search query
    const searchParams = {
      season,
    };
    console.log(searchParams);

    // Send the search parameters to the backend
    fetch("http://localhost:5000/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(searchParams),
    })
      .then((response) => response.json())
      .then((data) => {
        setSearchResults(data);
      })
      .catch((error) => {
        console.error("Error searching:", error);
      });
  };

  return (
    <div className="relative">
      <div
        className="hero min-h-screen relative overflow-hidden"
        style={{
          backgroundImage: "url(https://i.ibb.co.com/X2ZTwPM/DALL-E-2024-12-01-19-51-33-A-vibrant-banner-image-for-a-travel-agency-named-Globe-Trek-based-in-Bang.webp)",
        }}
      >
        {/* Enhanced overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-emerald-900/60"></div>
        
        {/* Floating elements for visual interest */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-cyan-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-orange-400/20 rounded-full blur-lg animate-pulse delay-500"></div>
        
        <div className="hero-content text-center text-neutral-content relative z-10 max-w-6xl mx-auto px-4">
          <div className="space-y-8">
            {/* Enhanced title with better typography */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-yellow-300 via-orange-300 to-red-400 bg-clip-text text-transparent">
                  <Typewriter
                    words={[
                      "Virtual Travel Experiences",
                      "Real-Time Travel Guidance",
                      "Global Adventure Tours",
                      "Personalized Travel Planning",
                      "Destination Exploration",
                    ]}
                    loop={""}
                    cursor
                    cursorStyle="✈️"
                    typeSpeed={50}
                    deleteSpeed={10}
                    delaySpeed={1000}
                  />
                </span>
              </h1>
              
              {/* Subtitle with better readability */}
              <p className="text-lg lg:text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
                GlobeTrek is a cutting-edge travel platform designed to transform
                the way you explore the world. With virtual local guides,
                real-time travel updates, and community-driven content, GlobeTrek
                offers a personalized and immersive travel experience.
              </p>
            </div>

            {/* Enhanced search section */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20 shadow-2xl max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center justify-center gap-2">
                <i className="fa fa-search text-yellow-300"></i>
                Find Your Perfect Adventure
              </h3>
              
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="w-full lg:w-64">
                  <select
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="select select-bordered w-full bg-white/90 text-gray-800 border-0 focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300 transition-all duration-200"
                  >
                    <option disabled value="">
                      🌍 Select Season
                    </option>
                    <option>❄️ Winter</option>
                    <option>🌸 Spring</option>
                    <option>☀️ Summer</option>
                    <option>🍂 Autumn</option>
                    <option>🌺 Year-Round</option>
                  </select>
                </div>

                <button
                  onClick={handleSearch}
                  className="btn bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white border-0 px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 w-full lg:w-auto"
                >
                  <i className="fa fa-search mr-2"></i>
                  Search Packages
                </button>
              </div>
            </div>

            {/* Search results */}
            <div className="w-full max-w-4xl mx-auto">
              <Search_Result results={searchResults}></Search_Result>
            </div>

            {/* Call to action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <button className="btn btn-outline border-2 border-yellow-300 text-yellow-300 hover:bg-yellow-300 hover:text-black transition-all duration-200 px-8 py-3 rounded-xl">
                <i className="fa fa-play mr-2"></i>
                Watch Demo
              </button>
              <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                <i className="fa fa-rocket mr-2"></i>
                Start Exploring
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
