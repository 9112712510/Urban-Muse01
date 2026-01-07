// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import { assets } from '../assets/assets';
// import Title from '../components/Title';
// import ProductItem from '../components/ProductItem';

// const Collections = () => {

//   const {products, search, showSearch} = useContext(ShopContext);
//   const [showFilter, setShowFilter] = useState(false);
//   const [filterProducts, setFilterProducts] = useState([]);
//   const [category, setCategory] = useState([]);
//   const [subCategory, setSubCategory] = useState([]);
//   const [sortType, setSortType] = useState('relevant')
  
  

//   const toggleCategory = (e) =>{
//     if (category.includes(e.target.value)) {
//       setCategory(prev=>prev.filter(item => item !== e.target.value))
//     }
//     else{
//       setCategory(prev => [...prev, e.target.value])
//     }
//   }
  
//    const toggleSubCategory = (e) =>{
//     if (subCategory.includes(e.target.value)) {
//       setSubCategory(prev=>prev.filter(item => item !== e.target.value))
//     }
//     else{
//       setSubCategory(prev => [...prev, e.target.value])
//     }
//   }

//   const applyFilter = () => {
//     let productsCopy = products.slice();

//     if (showSearch && search) {
//       productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
//     }
    
//     if (category.length > 0) {
//       productsCopy = productsCopy.filter(item => category.includes(item.category))
//     }

     
//     if (subCategory.length > 0) {
//       productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
//     }
//     setFilterProducts(productsCopy)
//   }

//   const sortProducts = () =>{
//     let fpCopy = filterProducts.slice()

//     switch (sortType) {
//       case 'low-high':
//         setFilterProducts(fpCopy.sort((a,b)=>(a.price - b.price)))
//         break;

//       case 'high-low':
//         setFilterProducts(fpCopy.sort((a,b)=>(b.price - a.price)))
//         break;
    
    
//       default:
//         applyFilter()
//         break;
//     }
//   }

//   useEffect(()=>{
//     setFilterProducts(products)
//   },[])

//   useEffect(()=>{
//     applyFilter()
//   },[category,subCategory,search, showSearch])

//   useEffect(()=>{
//     sortProducts();
//   },[sortType])

 
//   return (
//     <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      
//       <div className='min-w-60'>
//         <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2 '>FILTERS
//         <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt=''/>
//         </p>
//         <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
//           <p className='mb-3 text-sm font-medium'>CATEGORIES</p>

//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type='checkbox' value={'Men'} onChange={toggleCategory}/> Men
//             </p>
//           </div>

//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type='checkbox' value={'Women'} onChange={toggleCategory}/> Women
//             </p>
//           </div>

//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type='checkbox' value={'Kids'} onChange={toggleCategory}/> Kids
//             </p>
//           </div>

//         </div>

//         <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
//           <p className='mb-3 text-sm font-medium'>TYPE</p>

//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type='checkbox' value={'Topwear'}  onChange={toggleSubCategory}/> Topwear
//             </p>
//           </div>

//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type='checkbox' value={'Bottomwear'}  onChange={toggleSubCategory}/> Bottomwear
//             </p>
//           </div>

//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type='checkbox' value={'Winterwear'}  onChange={toggleSubCategory}/> Winterwear
//             </p>
//           </div>

//         </div>

//       </div>

//       <div className='flex-1'>
//         <div className='flex justify-between text-base sm:text-2xl mb-4'>
//           <Title text1={'All'} text2={'COLLECTIONS'}/>

//           <select onChange={(e) =>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2 mx-10'>
//             <option value="relevant">sort by: Relevant</option>
//             <option value="low-high">sort by: Low-High</option>
//             <option value="high-low">sort by: High-Low</option>
//           </select>
//         </div>

      
//       <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6-'>
//         {
//           filterProducts.map((item, index)=>(
//             <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image}/>
//           ))
//         }
//       </div>
//       </div>
//     </div>
//   )
// }

// export default Collections


import React, { useContext, useEffect, useState, useRef } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

// 🤖 Scroll-based Visibility Hook (For Staggered Card Animation)
const useInView = (options) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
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


const Collections = () => {

    const {products, search, showSearch} = useContext(ShopContext);
    const [showFilter, setShowFilter] = useState(false);
    const [filterProducts, setFilterProducts] = useState([]);
    const [category, setCategory] = useState([]);
    const [subCategory, setSubCategory] = useState([]);
    const [sortType, setSortType] = useState('relevant');
    
    const [gridRef, isGridInView] = useInView({ threshold: 0.1 }); 

    // --- FUNCTIONALITY (FIXED LOOP) ---
    const toggleCategory = (e) =>{
        if (category.includes(e.target.value)) {
            setCategory(prev=>prev.filter(item => item !== e.target.value))
        }
        else{
            setCategory(prev => [...prev, e.target.value])
        }
    }
    
    const toggleSubCategory = (e) =>{
        if (subCategory.includes(e.target.value)) {
            setSubCategory(prev=>prev.filter(item => item !== e.target.value))
        }
        else{
            setSubCategory(prev => [...prev, e.target.value])
        }
    }

    // NEW: `sortProducts` now accepts the array to sort and returns it, preventing the loop
    const sortProducts = (productsToSort) =>{
        let sortedCopy = productsToSort.slice();

        switch (sortType) {
            case 'low-high':
                // Note: The sort method modifies the array in place, so the slice is important.
                return sortedCopy.sort((a,b)=>(a.price - b.price));

            case 'high-low':
                return sortedCopy.sort((a,b)=>(b.price - a.price));
        
            default:
                return sortedCopy;
        }
    }

    // Modified `applyFilter` to return the filtered array
    const applyFilter = () => {
        let productsCopy = products.slice();

        if (showSearch && search) {
            productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
        }
        
        if (category.length > 0) {
            productsCopy = productsCopy.filter(item => category.includes(item.category))
        }
        
        if (subCategory.length > 0) {
            productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
        }
        // Instead of setting state here, return the array
        return productsCopy;
    }

    // Effect to run when category/subcategory/search changes
    useEffect(()=>{
        let filtered = applyFilter();
        // Now apply sorting directly to the filtered results
        let sorted = sortProducts(filtered); 
        setFilterProducts(sorted); // Set state only once per filter/sort change
    },[category, subCategory, search, showSearch, products, sortType]); // Added 'sortType' here

    // Removed the problematic useEffect([sortType])

    useEffect(()=>{
        // Initial load or products change
        let initialFiltered = applyFilter();
        let initialSorted = sortProducts(initialFiltered);
        setFilterProducts(initialSorted);
    },[products]); // Depend only on 'products' for initial setup
    
    // --- END FUNCTIONALITY FIX ---

    return (
        // 🌟 UI ENHANCEMENT: Main wrapper with better spacing and background
        <div className='max-w-7xl mx-auto px-4 sm:px-8 py-10 bg-gray-50'> 
            <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t border-gray-200'>
                
                {/* --- FILTER SIDEBAR WRAPPER --- */}
                <div className='min-w-60 sm:sticky sm:top-20 self-start z-10'> 
                    
                    {/* 🌟 UI: Filter Header with deep blue accent */}
                    <p onClick={() => setShowFilter(!showFilter)} 
                        className='my-2 text-xl font-bold flex items-center cursor-pointer gap-2 text-blue-800 hover:text-teal-600 transition-colors'>
                        FILTERS
                        {/* 🌟 ANIMATION: Smooth rotation on mobile dropdown */}
                        <img className={`h-3 sm:hidden transition-transform duration-300 ${showFilter ? 'rotate-180' : 'rotate-0'}`} 
                             src={assets.dropdown_icon} alt='Toggle filters'/>
                    </p>
                    
                    {/* 🌟 UI: Filter Content Wrapper with animation on mobile */}
                    <div className={`
                            // Original required classes
                            pl-5 py-3 mt-6 border border-gray-300 
                            // New animation classes for smooth open/close on mobile
                            transition-all duration-500 ease-in-out overflow-hidden 
                            ${showFilter ? 'max-h-[500px]' : 'max-h-0'} sm:max-h-full sm:block sm:rounded-xl sm:shadow-lg bg-white/90 backdrop-blur-sm 
                        `}>
                        
                        {/* CATEGORIES SECTION */}
                        <div>
                            {/* COLOR ACCENT */}
                            <p className='mb-3 text-sm font-medium text-teal-600 uppercase tracking-wider'>CATEGORIES</p>
                            <div className='flex flex-col gap-3 text-sm font-light text-gray-700'>
                                
                                {/* Item 1: Men */}
                                <label className='flex gap-2 items-center cursor-pointer hover:text-teal-500 transition-colors'>
                                    <input className='w-3 custom-checkbox' type='checkbox' value={'Men'} onChange={toggleCategory}/> Men
                                </label>
                                
                                {/* Item 2: Women */}
                                <label className='flex gap-2 items-center cursor-pointer hover:text-teal-500 transition-colors'>
                                    <input className='w-3 custom-checkbox' type='checkbox' value={'Women'} onChange={toggleCategory}/> Women
                                </label>
                                
                                {/* Item 3: Kids */}
                                <label className='flex gap-2 items-center cursor-pointer hover:text-teal-500 transition-colors'>
                                    <input className='w-3 custom-checkbox' type='checkbox' value={'Kids'} onChange={toggleCategory}/> Kids
                                </label>
                                
                            </div>
                        </div>

                        {/* TYPE SECTION */}
                        <div className={`border border-gray-300 pl-5 py-3 my-5 -ml-5 bg-gray-100 rounded-lg`}>
                            {/* COLOR ACCENT */}
                            <p className='mb-3 text-sm font-medium text-teal-600 uppercase tracking-wider'>TYPE</p>

                            <div className='flex flex-col gap-3 text-sm font-light text-gray-700'>
                                
                                {/* Item 1: Topwear */}
                                <label className='flex gap-2 items-center cursor-pointer hover:text-teal-500 transition-colors'>
                                    <input className='w-3 custom-checkbox' type='checkbox' value={'Topwear'} onChange={toggleSubCategory}/> Topwear
                                </label>

                                {/* Item 2: Bottomwear */}
                                <label className='flex gap-2 items-center cursor-pointer hover:text-teal-500 transition-colors'>
                                    <input className='w-3 custom-checkbox' type='checkbox' value={'Bottomwear'} onChange={toggleSubCategory}/> Bottomwear
                                </label>

                                {/* Item 3: Winterwear */}
                                <label className='flex gap-2 items-center cursor-pointer hover:text-teal-500 transition-colors'>
                                    <input className='w-3 custom-checkbox' type='checkbox' value={'Winterwear'} onChange={toggleSubCategory}/> Winterwear
                                </label>

                            </div>
                        </div>

                    </div>

                </div>
                
                {/* --- PRODUCTS SECTION --- */}
                <div className='flex-1'>
                    {/* 🌟 UI: Header with deep blue accent and subtle shadow */}
                    <div className='flex justify-between items-center text-base sm:text-2xl mb-6 pb-2 border-b-2 border-blue-800/50 shadow-sm'>
                        <Title text1={'All'} text2={'COLLECTIONS'}/>

                        {/* 🌟 UI: Sorting Select Box Styling */}
                        <select onChange={(e) =>setSortType(e.target.value)} 
                                className='border-2 border-gray-300 text-sm px-4 py-2 rounded-full mx-0 sm:mx-10 shadow-md bg-white cursor-pointer focus:ring-teal-500 focus:border-teal-500 transition-all'>
                            <option value="relevant">Sort by: Relevant</option>
                            <option value="low-high">Sort by: Price: Low-High</option>
                            <option value="high-low">Sort by: Price: High-Low</option>
                        </select>
                    </div>

                    {/* 🌟 UI: Active Filter Tags */}
                    {(category.length > 0 || subCategory.length > 0) && (
                        <div className='flex flex-wrap gap-3 mb-6 p-3 bg-white border border-gray-200 rounded-lg shadow-inner'>
                            <span className='text-sm font-semibold text-blue-800'>Active:</span>
                            {[...category, ...subCategory].map((tag, index) => (
                                <span key={index} className='px-3 py-1 bg-teal-500 text-white text-xs font-medium rounded-full flex items-center shadow-md transition-transform duration-200 hover:scale-[1.05]'>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}


                    {/* 🌟 ANIMATION: Product Grid with Staggered Entrance */}
                    <div ref={gridRef} 
                         className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-10'>
                        {
                            filterProducts.map((item, index)=>(
                                <div 
                                    key={item._id} 
                                    // 🌟 CARD VIEW CHANGE & ANIMATION: Subtle 3D lift on hover
                                    className={`
                                        p-3 bg-white rounded-xl shadow-xl border border-gray-100 
                                        transition-all duration-500 transform 
                                        hover:shadow-teal-300/50 hover:scale-[1.03] hover:translate-y-[-4px]
                                        
                                        // Staggered Fade-in Animation
                                        transition-all duration-700 ease-out 
                                        ${
                                            isGridInView 
                                                ? 'opacity-100 translate-y-0' 
                                                : 'opacity-0 translate-y-10'
                                        }
                                    `}
                                    style={{ transitionDelay: isGridInView ? `${index * 75}ms` : '0ms' }}
                                >
                                    <ProductItem 
                                        name={item.name} 
                                        id={item._id} 
                                        price={item.price} 
                                        image={item.image}
                                    />
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>

            {/* 🌟 CUSTOM CSS: To override the default browser checkbox and apply our TEAL accent */}
            <style>{`
                /* Target only the checkboxes inside the filter area to apply modern teal styling */
                .custom-checkbox[type='checkbox'] {
                    appearance: none;
                    background-color: #fff;
                    margin: 0;
                    font: inherit;
                    color: #14b8a6; /* Tailwind teal-500 */
                    width: 1.25rem;
                    height: 1.25rem;
                    border: 2px solid #14b8a6;
                    border-radius: 4px;
                    transform: translateY(-0.075em);
                    display: grid;
                    place-content: center;
                    cursor: pointer;
                    transition: all 200ms ease;
                }
                
                .custom-checkbox[type='checkbox']::before {
                    content: "";
                    width: 0.75rem;
                    height: 0.75rem;
                    clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%);
                    transform: scale(0);
                    opacity: 0;
                    background-color: #fff;
                    transition: transform 200ms ease-in-out, opacity 200ms ease-in-out;
                }
                
                .custom-checkbox[type='checkbox']:checked {
                    background-color: #14b8a6;
                    border-color: #14b8a6;
                }
                
                .custom-checkbox[type='checkbox']:checked::before {
                    transform: scale(1);
                    opacity: 1;
                }
                
                /* Ensure the user's w-3 class doesn't break our custom size, though we use the element name */
                .w-3 {
                    width: 0.75rem !important; /* Original w-3 size */
                }
            `}</style>
        </div>
    );
}

export default Collections;