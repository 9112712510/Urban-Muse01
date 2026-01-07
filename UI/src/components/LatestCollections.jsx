/*import React, {useContext, useEffect, useState} from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollections = () => {

    const {products} = useContext(ShopContext)
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(()=>{
        setLatestProducts(products.slice(0,10));
    },[])

    console.log(products);
    
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
          <Title text1={'LATEST'} text2={'COLLECTIONS'}/>
          <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus, rem!</p>
        </div>

        <div className='grid grid-col-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>  
         {
            latestProducts.map((item, index)=> (
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
            ))
         }    
        </div>  
    </div>
  )
}

export default LatestCollections*/



// import React, { useContext, useEffect, useState } from "react";
// import { ShopContext } from "../context/ShopContext";
// import Title from "./Title";
// import ProductItem from "./ProductItem";

// const LatestCollections = () => {
//   const { products } = useContext(ShopContext);
//   const [latestProducts, setLatestProducts] = useState([]);

//   useEffect(() => {
//     setLatestProducts(products.slice(0, 10));
//   }, [products]);

//   return (
//     <section className="my-16 px-4 sm:px-8">
//       {/* --- Section Title --- */}
//       <div className="text-center mb-10">
//         <Title text1="LATEST" text2="COLLECTIONS" />
//         <p className="mx-auto mt-3 max-w-2xl text-gray-500 text-sm sm:text-base">
//           Discover our newest products handpicked for you. Stylish, trendy, and
//           limited edition collections you’ll love!
//         </p>
//       </div>

//       {/* --- Products Grid --- */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
//         {latestProducts.map((item) => (
//           <ProductItem
//             key={item._id}
//             id={item._id}
//             image={item.image}
//             name={item.name}
//             price={item.price}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default LatestCollections;



import React, { useContext, useEffect, useState, useRef } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

// 🤖 Scroll-based Visibility Hook (Best Practice - UNCHANGED)
const useInView = (options) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        // Clean up observer immediately after first view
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

const LatestCollections = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);
  
  // Use the hook to track when the main content wrapper is in view
  const [gridRef, isGridInView] = useInView({ threshold: 0.1 });

  useEffect(() => {
    // Only grab the first 10 items as per original logic (UNCHANGED)
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  // Component to wrap each ProductItem for complex animation and interaction
  const AnimatedProductItem = ({ item, index }) => {
    const cols = 5; 
    const row = Math.floor(index / cols);
    const col = index % cols;
    const delay = (row * 100) + (col * 50); 

    const animationTransition = "transform 0.8s cubic-bezier(0.17, 0.84, 0.44, 1), opacity 0.6s ease-out";

    const animationClasses = isGridInView
      ? 'opacity-100 translate-y-0 scale-100'
      : 'opacity-0 translate-y-20 scale-90';

    return (
      <div 
        // 🌟 HOVER COLOR CHANGE IMPLEMENTED HERE 🌟
        className={`transition-all duration-300 ease-in-out perspective-1000 
                    // Changed simple shadow-2xl to a bespoke pink-tinted shadow
                    hover:shadow-[0_15px_30px_-5px_rgba(236,72,153,0.3)] hover:scale-[1.04] hover:rotate-y-[2deg] hover:rotate-x-[2deg]
                    ${animationClasses}
                    bg-white rounded-xl shadow-md overflow-hidden
                    `} 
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
    // 🌟 BEST UI: Added subtle background to the section for contrast
    <section className="my-16 px-4 sm:px-8 bg-gray-50 pt-16 pb-20">
      
      {/* --- Section Title (Animated Fade-in from Top) --- */}
      <div 
        ref={gridRef}
        className={`text-center mb-10 transition-all duration-1000 ease-out transform 
                    ${isGridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{ transitionDelay: '0ms' }} // Title appears first
      >
        <Title text1="LATEST" text2="COLLECTIONS" />
        <p className="mx-auto mt-3 max-w-2xl text-gray-600 text-sm sm:text-base">
          Discover our newest products handpicked for you. Stylish, trendy, and
          limited edition collections you’ll love!
        </p>
      </div>

      {/* --- Products Grid (Original Classes Maintained) --- */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {latestProducts.map((item, index) => (
          // Render the animated wrapper around each ProductItem
          <AnimatedProductItem 
            key={item._id} 
            item={item} 
            index={index} 
          />
        ))}
      </div>
      
      {/* Custom Styles for 3D Transform and custom animation timing */}
      {/* NOTE: The pink shadow is applied inline with the utility class for the best control */}
      <style>{`
        .perspective-1000 {
            perspective: 1000px;
        }
        .rotate-y-\\[2deg\\] {
            transform: rotateY(2deg);
        }
        .rotate-x-\\[2deg\\] {
            transform: rotateX(2deg);
        }
      `}</style>
    </section>
  );
};

export default LatestCollections;