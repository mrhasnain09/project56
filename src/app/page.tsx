"use client";
import React from "react";

const GreeneryPage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center 
      bg-gradient-to-r from-green-700 to-lime-500 text-white px-8">
      
      {/* Content Section */}
      <section className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl">
        
        {/* Text Side */}
        <div className="max-w-lg space-y-6">
          <h1 className="text-5xl font-extrabold">The Beauty of Greenery</h1>
          <p className="text-lg text-green-100">
            Greenery brings peace, freshness, and life to our environment.  
            Trees, plants, and grass are the true lungs of our planet.  
            Protecting them means protecting our future.
          </p>
        </div>

        {/* Circle Image Right Side */}
        <div className="mt-10 md:mt-0 md:ml-12">
          <img
            src="co.jpg"
            alt="Greenery"
            className="w-72 h-72 object-cover rounded-full shadow-2xl border-4 border-white"
          />
        </div>
      </section>
    </main>
  );
};

export default GreeneryPage;
