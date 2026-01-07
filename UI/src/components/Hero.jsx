/*import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-pink-600'>
        <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
           <div className='text-[#414141]'>
            <div className='flex items-center gap-2'>
                <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
                <p className='font-medium text-sm md:text-base'>OUR BESTSELLERS</p>
            </div>
            <h1 className='text-3xl  sm:py-3 lg:text-5xl leading=relaxed'>Latest Arrivals</h1>
            <div className='flex items-center gap-2'>
                <p className='font-semibold text-sm md:text-base'>Shop Now</p>
                <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
            </div>

           </div>

        </div>

        <img className='w-full sm:w-1/2' src={assets.hero_img} alt=''/>

    </div>
  )
}

export default Hero*/

// import React from "react";
// import { assets } from "../assets/assets";

// const Hero = () => {
//   return (
//     <section className="flex flex-col-reverse sm:flex-row items-center justify-between bg-gradient-to-r from-white to-gray-50 px-6 sm:px-12 py-12 sm:py-24">
      
//       {/* --- Left Content --- */}
//       <div className="w-full sm:w-1/2 flex flex-col items-start justify-center space-y-6">
//         {/* Label */}
//         <div className="flex items-center gap-3">
//           <span className="w-10 h-1 bg-black rounded-full" />
//           <p className="font-medium text-sm md:text-base uppercase tracking-wider text-gray-700">
//             Our Bestsellers
//           </p>
//         </div>

//         {/* Heading */}
//         <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-snug">
//           Latest Arrivals
//         </h1>

//         {/* Subtext (optional) */}
//         <p className="text-gray-500 max-w-sm">
//           Explore our newest collection and find your perfect style today.
//         </p>

//         {/* CTA */}
//         <div className="flex items-center gap-4">
//           <button className="relative font-semibold text-sm md:text-base text-black border-b-2 border-transparent hover:border-black transition-all duration-300">
//             Shop Now
//           </button>
//           <span className="w-10 h-[1px] bg-gray-700 hidden sm:block" />
//         </div>
//       </div>

//       {/* --- Right Image --- */}
//       <div className="w-full sm:w-1/2 flex justify-center sm:justify-end">
//         <img
//           src={assets.hero_img}
//           alt="Latest arrivals"
//           className="w-full max-w-md sm:max-w-lg lg:max-w-xl object-cover rounded-xl shadow-lg"
//         />
//       </div>
//     </section>
//   );
// };

// export default Hero;


import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Trigger the animation on component mount
  useEffect(() => {
    // Longer delay to ensure all assets are ready for a smooth, complex animation
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 200); 

    return () => clearTimeout(timer);
  }, []);

  return (
    // Enhanced Background: Wider gradient range, slight skew for dynamic feel
    <section className="flex flex-col-reverse sm:flex-row items-center justify-between bg-gradient-to-br from-gray-50 via-white to-gray-200 px-6 sm:px-12 py-20 sm:py-32 relative overflow-hidden">
      
      {/* Decorative Blur Element (Optional but highly advanced aesthetic) */}
      <div className="absolute top-1/4 left-0 w-40 h-40 bg-pink-300 opacity-20 rounded-full blur-3xl z-0 animate-pulse-slow"></div>
      
      {/* --- Left Content (Animated Fade-in from Top/Left) --- */}
      <div 
        className={`w-full sm:w-1/2 flex flex-col items-start justify-center space-y-6 relative z-10 
          transition-all duration-1000 ease-out 
          ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-20px]'}`
        }
      >
        {/* Label: Animated from the left */}
        <div className={`flex items-center gap-3 transition-all duration-700 ease-out delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-20px]'}`}>
          <span className="w-10 h-1 bg-gray-900 rounded-full shadow-md" />
          <p className="font-medium text-sm md:text-base uppercase tracking-widest text-gray-700">
            Our Bestsellers
          </p>
        </div>

        {/* Heading: Large, bold, staggered slide-up */}
        <h1 className={`text-4xl sm:text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight transition-all duration-1000 ease-out delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          The Future of <br className="hidden lg:inline" />
          <span className="text-pink-600 drop-shadow-lg">Modern Style.</span>
        </h1>

        {/* Subtext: Animated slide-up and fade */}
        <p className={`text-gray-600 max-w-lg text-lg transition-all duration-1000 ease-out delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          Explore our newest collection, meticulously curated for exceptional quality and timeless design.
        </p>

        {/* CTA: Animated final element with a dynamic hover effect */}
        <div className={`flex items-center gap-6 pt-4 transition-all duration-700 ease-out delay-800 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <button className="relative px-6 py-3 font-semibold text-sm md:text-base text-white bg-pink-600 rounded-full shadow-xl hover:bg-pink-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            Shop The Collection
          </button>
          <span className="w-12 h-[2px] bg-gray-400 hidden sm:block"></span>
        </div>
      </div>

      {/* --- Right Image (Layered & Floating Effect) --- */}
      <div 
        className={`w-full sm:w-1/2 flex justify-center sm:justify-end relative z-10 
          transition-all duration-1200 ease-in-out delay-500 
          ${isLoaded ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-10 rotate-3'}`
        }
      >
        {/* Image with a strong shadow for a 'floating' effect */}
        <img
          src={assets.hero_img}
          alt="Latest arrivals"
          className="w-full max-w-md sm:max-w-lg lg:max-w-xl object-cover rounded-3xl shadow-[0_30px_60px_-12px_rgba(0,0,0,0.3)] transform hover:scale-[1.01] transition-transform duration-500"
        />

        {/* Glassmorphism Badge/Card Overlay (Advanced UI) */}
        <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 sm:bottom-10 sm:left-auto sm:-translate-x-0 sm:right-0 p-4 backdrop-blur-md bg-white/30 border border-white/50 rounded-xl shadow-2xl transform transition-opacity duration-700 delay-1000">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-800">New Launch</p>
            <p className="text-xl font-extrabold text-pink-600">SS '25</p>
        </div>
      </div>

      {/* Custom Keyframe Styles (for the subtle background pulse animation) */}
      <style>{`
        @keyframes pulse-slow {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        .animate-pulse-slow {
            animation: pulse-slow 6s infinite ease-in-out;
        }
        .text-pink-600.drop-shadow-lg {
            text-shadow: 0 4px 6px rgba(236, 72, 153, 0.4);
        }
      `}</style>
    </section>
  );
};

export default Hero;