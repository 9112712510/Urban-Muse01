// import React from 'react'

// const NewsLetterBox = () => {

//   const onSubmitHandler = (event)=>{
//     event.preventDefault();
//   }
//   return (
//     <div className='text-center'>
//       <p className='text-2xl font-medium text-gray-800'> Subscribe now & get 20% off</p>
//       <p className='text-gray-400 mt-3'>
//         Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deserunt dignissimos est veritatis commodi atque nostrum?
//       </p>
//       <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
//         <input className='w-full sm:flex-1 outline-none' type='email' placeholder='Enter Your Email'/>
//         <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
//       </form>
//     </div>
//   )
// }

// export default NewsLetterBox


import React, { useEffect, useState, useRef } from 'react';

// 🤖 Scroll-based Visibility Hook (Required for animation)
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

const NewsLetterBox = () => {

    const onSubmitHandler = (event) => {
        event.preventDefault();
    }
    
    // Use the hook to track when the component is in view
    const [sectionRef, isSectionInView] = useInView({ threshold: 0.4 });

    // 🌟 ANIMATION CLASSES
    const animationClasses = isSectionInView
        ? 'opacity-100 translate-y-0 scale-100'
        : 'opacity-0 translate-y-10 scale-98';

    return (
        // 🌟 BEST UI & COLORS: Light Pink Gradient Background
        <div className='py-20 px-4 bg-gradient-to-br from-purple-50 to-pink-100 overflow-hidden'> 
            
            <div 
                ref={sectionRef} 
                // Inner content box remains white, giving high contrast
                className={`max-w-4xl mx-auto text-center p-8 rounded-3xl bg-white shadow-3xl 
                            transition-all duration-1000 ease-out transform 
                            ${animationClasses}`}
            >
                {/* Enhanced Typography */}
                <p className='text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3'>
                    Subscribe Now & Get 20% Off
                </p>
                <p className='text-gray-500 mt-3 max-w-xl mx-auto text-base sm:text-lg'>
                    Join our mailing list for exclusive access to new collections, sales, and style advice delivered straight to your inbox.
                </p>
                
                {/* BEST UI: Enhanced Form Design */}
                <form 
                    onSubmit={onSubmitHandler} 
                    className='w-full md:w-3/4 flex flex-col sm:flex-row items-center gap-3 mx-auto my-10 
                                // Form border set to the vibrant pink accent
                                border-2 border-pink-600 rounded-full overflow-hidden p-1 
                                shadow-lg transition-shadow duration-300 hover:shadow-pink-400/50'
                >
                    <input 
                        className='w-full sm:flex-1 outline-none px-4 py-3 text-lg placeholder-gray-500 bg-white' 
                        type='email' 
                        placeholder='Enter Your Email'
                        required
                    />
                    
                    {/* COLORS & UI: Vibrant Pink accent button maintained for high conversion */}
                    <button 
                        type='submit' 
                        className='w-full sm:w-auto bg-pink-600 text-white font-bold tracking-wider 
                                   text-base px-8 py-3 rounded-full 
                                   transition-all duration-300 transform hover:bg-pink-700 hover:scale-[1.02]'
                    >
                        SUBSCRIBE
                    </button>
                </form>
            </div>
            
            {/* Custom Styles for shadow tint */}
            <style>{`
                .shadow-3xl {
                  /* Using a soft pink tint for the shadow to match the background */
                   box-shadow: 0 20px 40px -10px rgba(236, 72, 153, 0.4); 
                }
            `}</style>
        </div>
    );
}

export default NewsLetterBox;