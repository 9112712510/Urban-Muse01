// import React, { useContext, useEffect, useState} from 'react'
// import { ShopContext } from '../context/ShopContext';
// import Title from './Title';
// import ProductItem from './ProductItem';

// const BestSeller = () => {

//         const {products} = useContext(ShopContext)
//         const [bestSeller, setBestSeller] = useState([]);

//         useEffect(()=>{
//             const bestProduct = products.filter((item)=>(item.bestseller))
//             setBestSeller(bestProduct.slice(0,5))
//         },[])


//   return (
//     <div className='my-10'>
//         <div className='text-center text-3xl py-8'>
//             <Title text1={'BEST'} text2={'SELLERS'}/>   
//             <p className='w-3/4 m-auto  text-xs sm:text-sm md:text-base text-gray-600'>
//             Lorem ipsum dolor, sit amet consectetur adipisicing elit. Placeat, unde nobis fugit reiciendis repellendus praesentium quidem corporis architecto amet. Iusto.
//             </p> 
//         </div>

//         <div className='grid grid-col-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>  
//          {
//             bestSeller.map((item, index)=> (
//                 <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
//             ))
//          }    
//         </div>  
//     </div>
//   )
// }

// export default BestSeller


import React, { useContext, useEffect, useState, useRef } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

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

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    // We don't need the isGridInView for the cascade anymore since it's now a marquee
    // We'll use a simple state to trigger the marquee visibility
    const [sectionRef, isSectionInView] = useInView({ threshold: 0.1 });

    useEffect(() => {
        // Filter and slice the products as per original logic
        const bestProduct = products.filter((item) => (item.bestseller));
        
        // 🌟 MARQUEE ADJUSTMENT: Duplicate the items to ensure seamless looping
        if (bestProduct.length > 0) {
            setBestSeller([...bestProduct.slice(0, 5), ...bestProduct.slice(0, 5)]); 
        } else {
            setBestSeller([]);
        }
    }, [products]);

    // Component to wrap each ProductItem for complex animation and interaction
    const AnimatedProductItem = ({ item, index }) => {
        // Removed cascade logic since the wrapper now handles movement
        
        // Use section visibility to trigger fade-in of individual cards
        const animationClasses = isSectionInView
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10';
        
        // Simple sequential delay for first appearance only
        const delay = index * 100;

        // ADVANCED: Custom, snappy cubic-bezier for transform
        const animationTransition = "transform 0.3s cubic-bezier(0.17, 0.84, 0.44, 1), opacity 0.3s ease-out";

        return (
            <div 
                // 🌟 Marquee Item Styling: Fixed width and margin for scrolling
                className={`flex-shrink-0 w-80 mr-6 transition-all duration-300 ease-in-out perspective-1000 
                            hover:shadow-[0_15px_30px_-5px_rgba(236,72,153,0.3)] hover:scale-[1.04] hover:rotate-y-[2deg] hover:rotate-x-[2deg]
                            ${animationClasses}
                            bg-white rounded-xl shadow-md overflow-hidden`} 
                style={{ transitionDelay: `${delay}ms`, transition: animationTransition }}
            >
                <ProductItem
                    key={item._id}
                    id={item._id}
                    image={item.image}
                    name={item.name}
                    price={item.price}
                />
            </div>
        );
    };


    return (
        // Wrapper for the entire section
        <div ref={sectionRef} className='my-10 bg-white py-16 px-4 sm:px-8 max-w-7xl mx-auto'>
            
            {/* --- Section Title (Animated Fade-in) --- */}
            <div 
                className={`text-center py-8 mb-8 transition-all duration-1000 ease-out transform 
                            ${isSectionInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: '0ms' }}
            >
                <Title text1={'BEST'} text2={'SELLERS'} />
                
                {/* Increased font size for readability */}
                <p className='w-full sm:w-3/4 m-auto text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl'>
                    Discover the items everyone is loving right now. These are our top-performing products, guaranteed to elevate your style.
                </p> 
            </div>

            {/* 🌟 MARQUEE WRAPPER 🌟 */}
            <div className='relative overflow-hidden'>
                <div 
                    // This container holds the items and scrolls them horizontally
                    className={`flex animate-marquee-slow w-max min-w-full`}
                >
                    {/* Items are rendered inside the animated container */}
                    {bestSeller.map((item, index) => (
                        <AnimatedProductItem 
                            key={item._id + index} // Unique key for duplicated items
                            item={item} 
                            index={index} 
                        />
                    ))}    
                </div> 
            </div>
            {/* End of Marquee Wrapper */}

            {/* Custom Styles for 3D Transform and MARQUEE KEYFRAMES */}
            <style>{`
                /* Standard 3D Classes */
                .perspective-1000 {
                    perspective: 1000px;
                }
                .rotate-y-\\[2deg\\] {
                    transform: rotateY(2deg);
                }
                .rotate-x-\\[2deg\\] {
                    transform: rotateX(2deg);
                }
                
                /* 🌟 MARQUEE ANIMATION KEYFRAMES 🌟 */
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); } /* Scrolls half the width (the duplicated portion) */
                }
                .animate-marquee-slow {
                    animation: marquee 30s linear infinite; /* 30 seconds for a smooth, slow scroll */
                }
            `}</style>
        </div>
    );
}

export default BestSeller;