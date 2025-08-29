import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Helmet } from "react-helmet";
import { toast } from "react-toastify";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  // Debug logging
  console.log("Packages component rendered");
  console.log("Current packages state:", packages);
  console.log("Loading state:", loading);
  console.log("Error state:", error);

  useEffect(() => {
    console.log("Packages useEffect triggered");
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      console.log("Fetching packages...");
      setLoading(true);
      setError(null);
      const response = await fetch("http://localhost:5000/package");
      console.log("Response status:", response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Fetched data:", data);
      setPackages(data);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to load packages. Please try again later.");
      toast.error("Failed to load packages");
    } finally {
      setLoading(false);
    }
  };

  // Handle delete
  const handleDelete = async (p_id) => {
    const proceed = confirm("Are you sure you want to delete this package?");

    if (proceed) {
      try {
        const response = await fetch(`http://localhost:5000/delete_package/${p_id}`, {
          method: "DELETE",
        });
        const data = await response.json();
        
        if (data.deletedCount > 0) {
          toast.success("Package deleted successfully!");
          const remaining = packages.filter((spot) => spot.p_id !== p_id);
          setPackages(remaining);
        } else {
          toast.error("Failed to delete package");
        }
      } catch (error) {
        console.error("Error deleting package:", error);
        toast.error("Failed to delete package");
      }
    }
  };

  // Filter and sort packages
  const filteredAndSortedPackages = packages
    .filter((pkg) => {
      const matchesSearch = pkg.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || pkg.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name?.localeCompare(b.name);
        case "price":
          return (a.price || 0) - (b.price || 0);
        case "duration":
          return (a.duration || 0) - (b.duration || 0);
        default:
          return 0;
      }
    });

  // Get unique categories
  const categories = ["all", ...new Set(packages.map(pkg => pkg.category).filter(Boolean))];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading amazing packages...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fa fa-exclamation-triangle text-red-600 text-2xl"></i>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={fetchPackages}
            className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-6 py-3 rounded-xl"
          >
            <i className="fa fa-refresh mr-2"></i>
            Try Again
          </button>
          
          {/* Fallback to show packages page even with error */}
          <div className="mt-8">
            <button 
              onClick={() => setError(null)}
              className="btn btn-outline border-gray-300 text-gray-600 hover:bg-gray-50 px-6 py-3 rounded-xl"
            >
              <i className="fa fa-eye mr-2"></i>
              Show Packages Page Anyway
            </button>
          </div>
        </div>
      </div>
    );
  }

  console.log("Rendering packages page with", packages.length, "packages");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Helmet>
        <title>GlobeTrek: Travel Packages</title>
      </Helmet>

      {/* Test Section - Remove this after debugging */}
      <div className="bg-red-100 p-4 text-center">
        <h2 className="text-xl font-bold text-red-800">DEBUG: Packages Component is Rendering!</h2>
        <p className="text-red-600">Packages count: {packages.length}</p>
        <p className="text-red-600">Loading: {loading.toString()}</p>
        <p className="text-red-600">Error: {error || 'None'}</p>
      </div>

      {/* Header Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Explore the World, Virtually and Beyond
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed mb-8">
            At GlobeTrek, we redefine travel by merging the excitement of real-world adventures 
            with the convenience of virtual exploration. Start navigating new horizons today!
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 rounded-full text-lg">
            <i className="fa fa-suitcase"></i>
            <span>{packages.length} Amazing Packages Available</span>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search packages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
              />
              <i className="fa fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
              >
                <option value="name">Sort by Name</option>
                <option value="price">Sort by Price</option>
                <option value="duration">Sort by Duration</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {filteredAndSortedPackages.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fa fa-search text-3xl text-emerald-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">No packages found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search criteria or browse all packages</p>
              <button 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-6 py-3 rounded-xl"
              >
                <i className="fa fa-refresh mr-2"></i>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAndSortedPackages.map((spot) => (
                <div key={spot.p_id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  {/* Package Image */}
                  <div className="relative">
                    <img
                      src={spot.photo}
                      alt={spot.name}
                      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                    />
                    {spot.category && (
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-emerald-500 text-white text-sm font-medium rounded-full">
                          {spot.category}
                        </span>
                      </div>
                    )}
                    {spot.price && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-white/90 text-emerald-600 text-lg font-bold rounded-full">
                          ${spot.price}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Package Content */}
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-3 line-clamp-2">
                      {spot.name}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {spot.description}
                    </p>

                    {/* Package Details */}
                    <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                      {spot.duration && (
                        <span className="flex items-center gap-2">
                          <i className="fa fa-clock"></i>
                          {spot.duration} days
                        </span>
                      )}
                      {spot.location && (
                        <span className="flex items-center gap-2">
                          <i className="fa fa-map-marker"></i>
                          {spot.location}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <NavLink to={`/package_details/${spot.p_id}`}>
                        <button className="w-full btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 py-3 rounded-xl transition-all duration-200">
                          <i className="fa fa-eye mr-2"></i>
                          View Details
                        </button>
                      </NavLink>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <NavLink to={`/update_package/${spot.p_id}`}>
                          <button className="btn btn-outline border-emerald-300 text-emerald-600 hover:bg-emerald-50 py-2 rounded-xl transition-all duration-200 w-full">
                            <i className="fa fa-edit mr-2"></i>
                            Update
                          </button>
                        </NavLink>
                        
                        <button
                          onClick={() => handleDelete(spot.p_id)}
                          className="w-full btn bg-red-50 hover:bg-red-100 text-red-600 border-red-200 hover:border-red-300 py-2 rounded-xl transition-all duration-200"
                        >
                          <i className="fa fa-trash mr-2"></i>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-600 mb-2">{packages.length}</div>
              <div className="text-gray-600">Total Packages</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {packages.filter(pkg => pkg.category === 'Adventure').length}
              </div>
              <div className="text-gray-600">Adventure Tours</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {packages.filter(pkg => pkg.category === 'Beach').length}
              </div>
              <div className="text-gray-600">Beach Getaways</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">
                {packages.filter(pkg => pkg.category === 'Cultural').length}
              </div>
              <div className="text-gray-600">Cultural Tours</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
