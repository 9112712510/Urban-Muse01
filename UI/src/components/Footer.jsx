// import React from 'react'
// import { assets } from '../assets/assets'

// const Footer = () => {
//   return (
//     <div>
//     <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm '>
//         <div>
//             <img src={assets.logo1} className='mb-5 w-20' alt='' />
//             <p className='w-full md:w-2/3 text-gray-600'>
//                 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ex, voluptas?
//                  ipsum dolor sit amet consectetur adipisicing elit. Aliquam, nisi? Lorem ipsum dolor sit
//             </p>
//         </div>

//         <div>
//             <p className='text-xl font-medium mb-5'>COMPANY</p>
//             <ul className='flex flex-col gap-1 text-gray-600'>
//                 <li>Home</li>
//                 <li>About us</li>
//                 <li>Delivery</li>
//                 <li>Privacy Policy</li>
//             </ul>
//         </div>

//         <div>
//             <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
//             <ul className='flex flex-col gap-1 text-gray-600'>
//               <li>+91-9112712510</li>
//               <li>prathameshkanse09@gmail.com</li>
//             </ul>
//         </div>
//     </div>

//     <div>
//         <hr/>
//         <p className='py-5 text-sm text-center'>Copyright 2024@ forever.com - All Right Reserved.</p>
//     </div>
//     </div>
//   )
// }

// export default Footer



import React, { useEffect, useRef } from 'react';
import { assets } from '../assets/assets';

// 🤖 Scroll-based Visibility Hook (Kept local for a complete file)
const useInView = (options) => {
  const ref = useRef(null);
  const [inView, setInView] = React.useState(false);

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

// Component for an animated column (for staggered effect)
const AnimatedColumn = ({ children, delay }) => {
    const [ref, inView] = useInView({ threshold: 0.1 });

    const animationClass = inView
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-10';

    return (
        <div 
            ref={ref} 
            // Apply stagger delay and the animation class
            className={`transition-all duration-700 ease-out ${animationClass}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

const Footer = () => {
    // We only need a ref for the entire section container
    const mainRef = useRef(null);
    const [inView, setInView] = React.useState(false);

    // Observer for the entire content block to trigger animations
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
                observer.unobserve(mainRef.current);
            }
        }, { threshold: 0.1 });

        if (mainRef.current) {
            observer.observe(mainRef.current);
        }

        return () => {
            if (mainRef.current) {
                observer.unobserve(mainRef.current);
            }
        };
    }, []);


    return (
        // Wrapper for the entire footer section
        <div ref={mainRef} className='max-w-7xl mx-auto px-6'>
            
            {/* Main Content Grid with Staggered Columns */}
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                
                {/* Column 1: Logo and Description (Delay 0ms) */}
                <AnimatedColumn delay={0}>
                    <img src={assets.logo1} className='mb-5 w-20' alt='Company Logo' />
                    <p className='w-full md:w-2/3 text-gray-600'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ex, voluptas?
                        ipsum dolor sit amet consectetur adipisicing elit. Aliquam, nisi? Lorem ipsum dolor sit
                    </p>
                </AnimatedColumn>

                {/* Column 2: COMPANY Links (Delay 150ms) */}
                <AnimatedColumn delay={150}>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        {/* Added subtle hover animation to list items */}
                        <li className='transition-colors duration-200 hover:text-gray-900 cursor-pointer'>Home</li>
                        <li className='transition-colors duration-200 hover:text-gray-900 cursor-pointer'>About us</li>
                        <li className='transition-colors duration-200 hover:text-gray-900 cursor-pointer'>Delivery</li>
                        <li className='transition-colors duration-200 hover:text-gray-900 cursor-pointer'>Privacy Policy</li>
                    </ul>
                </AnimatedColumn>

                {/* Column 3: GET IN TOUCH (Delay 300ms) */}
                <AnimatedColumn delay={300}>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li className='transition-colors duration-200 hover:text-gray-900'>+91-9112712510</li>
                        <li className='transition-colors duration-200 hover:text-gray-900'>prathameshkanse09@gmail.com</li>
                    </ul>
                </AnimatedColumn>
            </div>

            {/* Footer Bottom with Advanced Divider */}
            <div 
                // Animate the bottom section separately for a crisp entrance
                className={`transition-all duration-700 ease-out delay-[450ms] ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
                {/* Advanced: Using Tailwind classes for a sleek, two-tone border */}
                <div className='w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-4'></div>
                
                <p className='py-5 text-sm text-center text-gray-500'>Copyright 2024@ forever.com - All Right Reserved.</p>
            </div>
        </div>
    );
};

export default Footer;