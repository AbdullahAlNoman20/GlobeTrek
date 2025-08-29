import { Helmet } from "react-helmet";

const Testimonial = () => {
  const teamMembers = [
    {
      name: "Abdullah Al Noman",
      id: "221-15-5387",
      role: "Project Lead & Full Stack Developer",
      image: "https://i.ibb.co.com/Hh8Xbt8/DALL-E-2024-12-01-19-51-40-A-modern-and-vibrant-logo-design-for-a-travel-agency-named-Globe-Trek-bas.webp",
      skills: ["React", "Node.js", "MongoDB"]
    },
    {
      name: "Abrar Hameem Bornil",
      id: "221-15-5331",
      role: "Frontend Developer",
      image: "https://i.ibb.co.com/rtJcSwL/DALL-E-2024-12-01-20-04-49-A-clean-and-professional-banner-image-for-a-Cox-s-Bazar-tour-package-prom.webp",
      skills: ["React", "JavaScript", "CSS"]
    },
    {
      name: "Khatamoon Nur Maharu",
      id: "221-15-5421",
      role: "Backend Developer",
      image: "https://i.ibb.co.com/FBCKtdV/DALL-E-2024-12-01-20-59-21-A-professional-banner-image-for-a-Sajek-Valley-tour-package-prom.webp",
      skills: ["Node.js", "Express", "Database"]
    },
    {
      name: "Nusrat Jahan Mila",
      id: "221-15-5758",
      role: "UI/UX Designer",
      image: "https://i.ibb.co.com/X2ZTwPM/DALL-E-2024-12-01-19-51-33-A-vibrant-banner-image-for-a-travel-agency-named-Globe-Trek-based-in-Bang.webp",
      skills: ["Figma", "Design", "Prototyping"]
    },
    {
      name: "Mostafizur Rahman",
      id: "221-15-5316",
      role: "Full Stack Developer",
      image: "https://i.ibb.co.com/Hh8Xbt8/DALL-E-2024-12-01-19-51-40-A-modern-and-vibrant-logo-design-for-a-travel-agency-named-Globe-Trek-bas.webp",
      skills: ["React", "Python", "Django"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Helmet>
        <title>GlobeTrek: About Us</title>
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-teal-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
              About <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">GlobeTrek</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Navigating New Horizons with Virtual and Personalized Real-Time Travel Guidance
            </p>
          </div>
          
          <div className="relative">
            <img
              src="https://i.ibb.co.com/X2ZTwPM/DALL-E-2024-12-01-19-51-33-A-vibrant-banner-image-for-a-travel-agency-named-Globe-Trek-based-in-Bang.webp"
              alt="GlobeTrek Travel Platform"
              className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-100">
                  <h3 className="text-xl font-semibold text-emerald-800 mb-3 flex items-center gap-3">
                    <i className="fa fa-bullseye text-2xl"></i>
                    Mission
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    To revolutionize the travel experience by providing comprehensive, real-time guidance that connects travelers with detailed local knowledge, ensuring safe, enriching, and unforgettable journeys.
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
                  <h3 className="text-xl font-semibold text-blue-800 mb-3 flex items-center gap-3">
                    <i className="fa fa-eye text-2xl"></i>
                    Vision
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    To become the world's leading platform for intelligent travel guidance, bridging the gap between travelers and destinations through innovative technology and personalized experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">The Problem We Solve</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="fa fa-exclamation-triangle text-red-600 text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Lack of Local Knowledge</h4>
                    <p className="text-gray-600 text-sm">Travelers often miss opportunities due to insufficient local information</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="fa fa-exclamation-triangle text-red-600 text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Safety Concerns</h4>
                    <p className="text-gray-600 text-sm">Limited information can lead to safety issues in unfamiliar destinations</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="fa fa-exclamation-triangle text-red-600 text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Resource Scarcity</h4>
                    <p className="text-gray-600 text-sm">Less popular destinations lack well-established tourist resources</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Solution</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              GlobeTrek revolutionizes travel by offering an advanced web application with comprehensive features designed to enhance your travel planning and in-destination experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fa fa-globe text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Virtual Exploration</h3>
              <p className="text-gray-600 leading-relaxed">
                Experience destinations through immersive virtual tours before you even pack your bags
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fa fa-clock text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Real-Time Updates</h3>
              <p className="text-gray-600 leading-relaxed">
                Get instant updates on weather, local events, and safety alerts in real-time
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fa fa-user-friends text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Local Guidance</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with local experts and get insider tips for authentic experiences
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The brilliant minds behind GlobeTrek who are passionate about revolutionizing the travel experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-emerald-200 shadow-lg">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-emerald-600 font-medium mb-1">{member.role}</p>
                  <p className="text-sm text-gray-500 mb-4">ID: {member.id}</p>
                  
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of travelers who are already experiencing the future of travel with GlobeTrek
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
              <i className="fa fa-rocket mr-2"></i>
              Start Exploring
            </button>
            <button className="btn btn-outline border-2 border-emerald-300 text-emerald-300 hover:bg-emerald-300 hover:text-gray-900 px-8 py-4 text-lg rounded-xl transition-all duration-200">
              <i className="fa fa-play mr-2"></i>
              Watch Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonial;
