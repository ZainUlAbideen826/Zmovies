import React from 'react';
import { Navbar, Footer } from '../components';

function AboutUs() {
  const teamMembers = [
    {
      name: "Zain Ijaz",
      role: "Frontend Developer",
      image: "/assets/images/myimage.jpeg",
    },
    {
      name: "Zain Ijaz",
      role: "UI/UX Designer",
      image: "/assets/images/myimage.jpeg",
    },
    {
      name: "Zain Ijaz",
      role: "Project Manager",
      image: "/assets/images/myimage.jpeg",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="text-white font-Roboto max-w-7xl mx-auto px-5 sm:px-8 my-12">
        {/* Page Header */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-center sm:text-left">
          About Us
        </h1>

        {/* Company/Project Description */}
        <p className="text-gray-300 text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed text-center sm:text-left">
          Welcome to <b>ZMovies</b> - your ultimate destination for discovering and exploring the world of movies.
          Our platform provides curated movie lists, trending films, top-rated classics, and personalized recommendations
          to help you find your next favorite movie. We are passionate about cinema and aim to bring movie lovers together
          through an easy-to-use, visually engaging experience.
        </p>

        {/* Mission Section */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3 sm:mb-4">Our Mission</h2>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed text-center sm:text-left">
            Our mission is to make discovering movies simple, fun, and interactive. We want to connect audiences
            with films they love while highlighting timeless classics and hidden gems.
          </p>
        </div>

        {/* Team Section */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8 text-center">Meet the Team</h2>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex flex-col items-center text-center max-w-xs">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 sm:w-36 h-28 sm:h-36 rounded-full object-cover mb-4 border-2 border-gray-600"
                />
                <h3 className="text-lg sm:text-xl font-bold">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 sm:mt-12 text-center">
          <p className="text-gray-400 text-base sm:text-lg">
            Join us on this cinematic journey and explore the world of movies like never before!
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default AboutUs;
