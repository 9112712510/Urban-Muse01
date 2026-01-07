// import React from 'react'
// import { assets } from '../assets/assets'

// const OurPolicy = () => {
//   return (
//     <div className='flex flex-col sm:flex-row justify-around gap-12 sm-gap-2 text-center py-40'>

//       <div>
//         <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt=''/>
//         <p className=' font-semibold '>Easy Exchange Policy</p>
//         <p className=' text-gray-400'>we offer hassle free exchnage policy</p>
//       </div>
//       <div>
//         <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt=''/>
//         <p className=' font-semibold '>7 Days Return Policy</p>
//         <p className=' text-gray-400'>we provide 7 days free return policy</p>
//       </div>
//       <div>
//         <img src={assets.support_img} className='w-12 m-auto mb-5' alt=''/>
//         <p className=' font-semibold '>Best customer Support</p>
//         <p className=' text-gray-400'>we provide 24/7 customer support</p>
//       </div>


//     </div>
//   )
// }

// export default OurPolicy




import React, { useEffect, useState, useRef } from 'react';
import { assets } from '../assets/assets';

// 🤖 Scroll-based Visibility Hook (Best Practice - UNCHANGED)
const useInView = (options) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.unobserve(ref.current);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return [ref, inView];
};

const OurPolicy = () => {
  const [sectionRef, isSectionInView] = useInView({ threshold: 0.2 });

  // Component to wrap each policy item for individual animation and styling
  const AnimatedPolicyItem = ({ children, delay }) => {
    // 🌟 ENHANCED ANIMATION: More pronounced slide-up and fade
    const animationClasses = isSectionInView
      ? 'opacity-100 translate-y-0 scale-100'
      : 'opacity-0 translate-y-20 scale-95';

    return (
      <div 
        // 🌟 BEST UI & COLORS:
        // - Gradient background for depth
        // - Elegant shadow
        // - Dynamic hover effects with color
        className={`relative bg-gradient-to-br from-white to-pink-50 p-8 rounded-2xl 
                    shadow-xl border border-pink-100 flex-1 min-w-[280px]
                    transition-all duration-700 ease-out transform 
                    hover:scale-[1.05] 
                    hover:shadow-3xl hover:border-pink-300 // Custom shadow for darker tint
                    ${animationClasses}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
        {/* Subtle decorative element for extra flair */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-transparent to-pink-100 opacity-20 rounded-2xl pointer-events-none"></div>
      </div>
    );
  };

  return (
    // 🌟 BEST UI & COLORS: Main section with a rich, inviting background
    <div ref={sectionRef} className='bg-gradient-to-br from-purple-50 to-pink-100 py-24 px-6 sm:px-12'>
      <div className='flex flex-col sm:flex-row justify-center items-stretch gap-8 sm:gap-12 text-center max-w-7xl mx-auto'>

        {/* Policy Item 1: Easy Exchange Policy */}
        <AnimatedPolicyItem delay={0}>
          {/* 🌟 COLORS: Icon with a vibrant border and shadow */}
          <div className="w-16 h-16 m-auto mb-6 flex items-center justify-center rounded-full bg-pink-100 border-2 border-pink-300 shadow-lg">
            <img src={assets.exchange_icon} className='w-9 h-9 object-contain filter drop-shadow-md text-pink-600' alt='Easy Exchange' />
          </div>
          <p className='font-extrabold text-2xl mb-2 text-gray-900'>Easy Exchange</p>
          <p className='text-gray-600 text-base'>We offer a hassle-free exchange policy to ensure your complete satisfaction.</p>
        </AnimatedPolicyItem>

        {/* Policy Item 2: 7 Days Return Policy */}
        <AnimatedPolicyItem delay={200}>
           {/* 🌟 COLORS: Icon with a vibrant border and shadow */}
          <div className="w-16 h-16 m-auto mb-6 flex items-center justify-center rounded-full bg-pink-100 border-2 border-pink-300 shadow-lg">
            <img src={assets.quality_icon} className='w-9 h-9 object-contain filter drop-shadow-md text-pink-600' alt='7 Days Return' />
          </div>
          <p className='font-extrabold text-2xl mb-2 text-gray-900'>7 Days Return</p>
          <p className='text-gray-600 text-base'>Enjoy peace of mind with our 7-day free return policy on all products.</p>
        </AnimatedPolicyItem>

        {/* Policy Item 3: Best Customer Support */}
        <AnimatedPolicyItem delay={400}>
           {/* 🌟 COLORS: Icon with a vibrant border and shadow */}
          <div className="w-16 h-16 m-auto mb-6 flex items-center justify-center rounded-full bg-pink-100 border-2 border-pink-300 shadow-lg">
            <img src={assets.support_img} className='w-9 h-9 object-contain filter drop-shadow-md text-pink-600' alt='Customer Support' />
          </div>
          <p className='font-extrabold text-2xl mb-2 text-gray-900'>24/7 Support</p> {/* Shortened title for impact */}
          <p className='text-gray-600 text-base'>Our dedicated team provides round-the-clock customer support for all your needs.</p>
        </AnimatedPolicyItem>

      </div>
      {/* Custom styles for hover shadow */}
      <style>{`
        .hover\\:shadow-3xl:hover {
          box-shadow: 0 20px 40px -10px rgba(236, 72, 153, 0.4); /* Pink shadow */
        }
      `}</style>
    </div>
  );
};

export default OurPolicy;