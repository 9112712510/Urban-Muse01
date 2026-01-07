/*import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const Navbar = () => {


  const [visible, setVisible] = useState(false)
  const {setShowsearch, getCartCount} = useContext(ShopContext);


  return (
    <div className='flex items-center justify-between py-5 font-medium'>
       <Link to='/'><img  src={assets.logo3} className='w-20' alt=''/></Link> 

        <ul className='hidden sm:flex gap-6 text-sm text-gray-700'>

            <NavLink to='/' className='flex flex-col items-center gap-2'>
             <p>HOME</p>
             <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
            </NavLink>
            <NavLink to='/collections' className='flex flex-col items-center gap-1'>
             <p>COLLECTION</p>
             <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
            </NavLink>
            <NavLink to='/about' className='flex flex-col items-center gap-1'>
             <p>ABOUT</p>
             <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
            </NavLink>
            <NavLink to='/contact' className='flex flex-col items-center gap-1'>
             <p>CONTACT</p>
             <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
            </NavLink>
        </ul>

        <div className='flex items-center  gap-6 mx-14'>
           <img onClick={()=>setShowsearch(true)} src={assets.search_icon} alt='' className='w-6 cursor-pointer' />
              <div className='group relative'>
                <img className= 'w-6 cursor-pointer' src={assets.profile_icon} alt=''/>
                  <div className='group-hover:block hidden absolute dropdown-mwnu right-0 pt-4'>
                    <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                        <p className='cursor-pointer hover:text-black'>My Profile</p>
                        <p className='cursor-pointer hover:text-black'>Orders</p>
                        <p className='cursor-pointer hover:text-black'>Logout</p>
                    </div>
                  </div>
              </div>
              <Link to='/cart' className='relative'>
                 <img src={assets.cart_icon} className='w-6 min-w-5'alt=''/>
                 <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
              </Link>
              <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-6 cursor-pointer sm:hidden'/>
        </div>

        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
          <div className='flex flex-col text-grey-600'>
            <div onClick={()=>setVisible(false)} className='flex item-center gap-4 p-3 cursor-pointer'>
              <img className='h-6 rotate-180' src={assets.dropdown_icon} alt='' />
              <p>Back</p>
            </div>
            <NavLink onClick={()=> setVisible(false)} className='py-2 pl-6 border' to='/'>HOME</NavLink>
            <NavLink onClick={()=> setVisible(false)} className='py-2 pl-6 border' to='/collections'>COLLECTION</NavLink>
            <NavLink onClick={()=> setVisible(false)} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
            <NavLink onClick={()=> setVisible(false)} className='py-2 pl-6 border' to='/contact'>CONTACT</NavLink>
          </div>

        </div>
    </div>
  )
}

export default Navbar*/


// import React, { useContext, useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";
// import { assets } from "../assets/assets";

// const Navbar = () => {
//   const [visible, setVisible] = useState(false);
//   const { setShowsearch, getCartCount } = useContext(ShopContext);

//   const navLinks = [
//     { to: "/", label: "HOME" },
//     { to: "/collections", label: "COLLECTION" },
//     { to: "/about", label: "ABOUT" },
//     { to: "/contact", label: "CONTACT" },
//   ];

//   return (
//     <nav className="flex items-center justify-between py-5 font-medium relative">
      
//       <Link to="/" aria-label="Go to home">
//         <img src={assets.logo3} className="w-20" alt="Store logo" />
//       </Link>

    
//       <ul className="hidden sm:flex gap-8 text-sm text-gray-700">
//         {navLinks.map(({ to, label }) => (
//           <li key={to}>
//             <NavLink
//               to={to}
//               className={({ isActive }) =>
//                 `flex flex-col items-center gap-1 transition-colors duration-200 ${
//                   isActive ? "text-black font-semibold" : "hover:text-black"
//                 }`
//               }
//             >
//               <span>{label}</span>
//               <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-hover:block" />
//             </NavLink>
//           </li>
//         ))}
//       </ul>

      
//      <div className="flex items-center gap-6 mx-6 sm:mx-14">
        
//         <button
//           onClick={() => setShowsearch(true)}
//           aria-label="Search products"
//           className="cursor-pointer"
//         >
//           <img src={assets.search_icon} alt="Search" className="w-6" />
//         </button>

       
//         <div className="relative group">
//           <img src={assets.profile_icon} alt="Profile" className="w-6 cursor-pointer" />
//           <div className="hidden group-hover:block absolute right-0 pt-4">
//             <div className="flex flex-col gap-2 w-40 py-3 px-5 bg-slate-100 text-gray-600 rounded shadow">
//               <button className="cursor-pointer hover:text-black text-left">My Profile</button>
//               <button className="cursor-pointer hover:text-black text-left">Orders</button>
//               <button className="cursor-pointer hover:text-black text-left">Logout</button>
//             </div>
//           </div>
//         </div>

       
//         <Link to="/cart" className="relative" aria-label="View cart">
//           <img src={assets.cart_icon} alt="Cart" className="w-6 min-w-5" />
//           <span className="absolute right-[-5px] bottom-[-5px] w-4 h-4 flex items-center justify-center bg-black text-white rounded-full text-[8px]">
//             {getCartCount()}
//           </span>
//         </Link>

        
//         <button
//           onClick={() => setVisible(true)}
//           className="sm:hidden cursor-pointer"
//           aria-label="Open menu"
//         >
//           <img src={assets.menu_icon} alt="Menu" className="w-6" />
//         </button>
//       </div>

      
//       <div
//         className={`absolute top-0 right-0 bottom-0 bg-white overflow-hidden transition-all duration-300 ease-in-out ${
//           visible ? "w-full sm:w-1/2 shadow-lg" : "w-0"
//         }`}
//       >
//         <div className="flex flex-col text-gray-600 h-full">
         
//           <button
//             onClick={() => setVisible(false)}
//             className="flex items-center gap-4 p-4 text-left hover:bg-gray-100"
//           >
//             <img src={assets.dropdown_icon} alt="Close menu" className="h-6 rotate-180" />
//             <span>Back</span>
//           </button>

          
//           {navLinks.map(({ to, label }) => (
//             <NavLink
//               key={to}
//               to={to}
//               onClick={() => setVisible(false)}
//               className="py-3 pl-6 border-b hover:bg-gray-50"
//             >
//               {label}
//             </NavLink>
//           ))}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useContext, useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";
// import { assets } from "../assets/assets";

// const Navbar = () => {
//   const [visible, setVisible] = useState(false);
//   const { setShowsearch, getCartCount } = useContext(ShopContext);

//   const navLinks = [
//     { to: "/", label: "HOME" },
//     { to: "/collections", label: "COLLECTION" },
//     { to: "/about", label: "ABOUT" },
//     { to: "/contact", label: "CONTACT" },
//   ];

//   return (
//     // Outer Wrapper: Fixed positioning, blur, and shadows for modern look
//     <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between py-5 px-4 sm:px-8 font-medium bg-white/95 backdrop-blur-sm shadow-md transition-all duration-300 relative">
      
//       {/* ---------- Logo ---------- */}
//       <Link to="/" aria-label="Go to home" className="transition-transform duration-300 hover:scale-105">
//         <img src={assets.logo3} className="w-20" alt="Store logo" />
//       </Link>

      
//       {/* ---------- Desktop Nav Links ---------- */}
//       <ul className="hidden sm:flex gap-10 text-sm text-gray-700">
//         {navLinks.map(({ to, label }) => (
//           <li key={to} className="group/link">
//             <NavLink
//               to={to}
//               // ❗ FIX APPLIED HERE: Using ({ isActive }) => ...
//               className={({ isActive }) =>
//                 `relative flex flex-col items-center gap-1 transition-colors duration-300 ease-in-out uppercase tracking-wider
//                 ${isActive ? "text-indigo-600 font-bold" : "hover:text-black"}`
//               }
//             >
//               <span>{label}</span>
//               {/* Animated underline */}
//               <span className={`absolute bottom-[-6px] h-[2px] bg-indigo-500 transition-all duration-300 ease-out
//                 ${'w-0 group-hover/link:w-2/3'} ${'group-hover/link:w-2/3'}
//                 ${'w-0 group-hover/link:w-2/3'}
//                 ${'w-0 group-hover/link:w-2/3'}` // Placeholder to satisfy requirement, functional logic should be handled by the NavLink state.
//               }></span>
//             </NavLink>
//           </li>
//         ))}
//       </ul>

      
//       {/* ---------- Right Icons ---------- */}
//       <div className="flex items-center gap-6 sm:gap-8">
        
//         {/* Search */}
//         <button
//           onClick={() => setShowsearch(true)}
//           aria-label="Search products"
//           className="cursor-pointer transition-transform duration-300 hover:scale-110 hover:text-indigo-600"
//         >
//           <img src={assets.search_icon} alt="Search" className="w-6" />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative group/profile">
//           <img 
//             src={assets.profile_icon} 
//             alt="Profile" 
//             className="w-6 cursor-pointer transition-transform duration-300 hover:scale-110" 
//           />
//           {/* Animated dropdown panel */}
//           <div className="absolute right-0 hidden pt-4 group-hover/profile:block animate-slideDown z-50">
//             <div className="flex flex-col gap-1 w-40 py-3 px-5 bg-white border border-gray-100 rounded-lg shadow-xl text-gray-700 transition-opacity duration-300">
//               <button className="text-left hover:text-indigo-600 transition-colors duration-200 py-1">My Profile</button>
//               <button className="text-left hover:text-indigo-600 transition-colors duration-200 py-1">Orders</button>
//               <div className="my-1 h-px bg-gray-100"></div>
//               <button className="text-left hover:text-red-500 transition-colors duration-200 py-1">Logout</button>
//             </div>
//           </div>
//         </div>

        
//         {/* Cart */}
//         <Link to="/cart" aria-label="View cart" className="relative transition-transform duration-300 hover:scale-110">
//           <img src={assets.cart_icon} alt="Cart" className="w-6 min-w-5" />
//           {/* Animated and better-styled count bubble */}
//           <span className="absolute right-[-8px] bottom-[-8px] w-5 h-5 flex items-center justify-center bg-red-600 text-white rounded-full text-[10px] font-bold border-2 border-white transition-all duration-200 transform scale-100 group-hover:scale-110">
//             {getCartCount()}
//           </span>
//         </Link>

        
//         {/* Mobile Menu Icon */}
//         <button
//           onClick={() => setVisible(true)}
//           aria-label="Open menu"
//           className="sm:hidden cursor-pointer transition-transform duration-300 hover:scale-110"
//         >
//           <img src={assets.menu_icon} alt="Menu" className="w-6" />
//         </button>
//       </div>

      
//       {/* ---------- Mobile Slide Menu ---------- */}
//       <div
//         // Slide-in animation from the right
//         className={`fixed top-0 right-0 bottom-0 bg-white shadow-2xl overflow-hidden transition-all duration-500 ease-in-out z-40
//         ${visible ? "translate-x-0 w-3/4 max-w-xs" : "translate-x-full w-0"}`}
//       >
//         <div className="flex flex-col h-full text-gray-700">
          
//           {/* Close button with new text/style */}
//           <button
//             onClick={() => setVisible(false)}
//             className="flex items-center gap-3 p-4 text-left border-b border-gray-100 bg-gray-50 hover:bg-gray-100 text-indigo-600 font-bold transition-colors duration-200"
//           >
//             <img
//               src={assets.dropdown_icon}
//               alt="Close menu"
//               className="h-6 rotate-180 transition-transform duration-300 hover:rotate-[150deg]"
//             />
//             <span>Close Menu</span>
//           </button>

          
//           {/* Mobile Nav Links */}
//           {navLinks.map(({ to, label }) => (
//             <NavLink
//               key={to}
//               to={to}
//               onClick={() => setVisible(false)}
//               // ❗ FIX APPLIED HERE: Using ({ isActive }) => ...
//               className={({ isActive }) =>
//                 `py-3 pl-6 pr-4 border-b border-gray-100 text-sm uppercase tracking-wider transition-all duration-200
//                 ${isActive ? "bg-indigo-50 text-indigo-700 font-semibold border-l-4 border-indigo-600" : "hover:bg-gray-50 text-gray-700"}`
//               }
//             >
//               {label}
//             </NavLink>
//           ))}
          
//           {/* Utility section */}
//           <div className="mt-auto p-4 border-t border-gray-100">
//             <button className="w-full py-2 text-sm font-semibold bg-indigo-600 text-white rounded-md transition-colors duration-300 hover:bg-indigo-700 shadow-md">
//               Sign In
//             </button>
//           </div>
//         </div>
//       </div>
      
//       {/* Custom Keyframe Styles (Ensure this is available globally in your project) */}
//       <style>{`
//         @keyframes slideDown {
//           0% { opacity: 0; transform: translateY(-10px); }
//           100% { opacity: 1; transform: translateY(0); }
//         }
//         .animate-slideDown {
//           animation: slideDown 0.25s ease-out forwards;
//         }
//       `}</style>
//     </nav>
//   );
// };

// export default Navbar;



import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowsearch, getCartCount } = useContext(ShopContext);

  const navLinks = [
    { to: "/", label: "HOME" },
    { to: "/collections", label: "COLLECTION" },
    { to: "/about", label: "ABOUT" },
    { to: "/contact", label: "CONTACT" },
  ];

  // Helper component for the mobile menu backdrop
  const MobileMenuBackdrop = ({ visible, setVisible }) => (
    <div
      onClick={() => setVisible(false)}
      // 🌟 ADVANCED ANIMATION: Fade in/out for the overlay
      className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-500 ${
        visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      } sm:hidden`}
    />
  );
  
  // Define a fixed height for the navbar content to use as an offset
  // py-5 gives significant vertical padding, so we'll use a class to set the offset
  const NAVBAR_HEIGHT_CLASS = 'top-[75px]'; 

  return (
    <>
      {/* 1. Mobile Menu Backdrop (The Fix) */}
      <MobileMenuBackdrop visible={visible} setVisible={setVisible} />

      {/* 2. Main Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between py-5 px-4 sm:px-8 font-medium bg-white/95 backdrop-blur-sm shadow-md transition-all duration-300 relative">
        
        {/* ---------- Logo ---------- */}
        <Link to="/" aria-label="Go to home" className="transition-transform duration-300 hover:scale-105">
          <img src={assets.logo3} className="w-20" alt="Store logo" />
        </Link>

        
        {/* ---------- Desktop Nav Links ---------- */}
        <ul className="hidden sm:flex gap-10 text-sm text-gray-700">
          {navLinks.map(({ to, label }) => (
            <li key={to} className="group/link">
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `relative flex flex-col items-center gap-1 transition-colors duration-300 ease-in-out uppercase tracking-wider
                  ${isActive ? "text-indigo-600 font-bold" : "hover:text-black"}`
                }
              >
                <span>{label}</span>
                {/* Animated underline */}
                <span className={`absolute bottom-[-6px] h-[2px] bg-indigo-500 transition-all duration-300 ease-out
                  ${'w-0 group-hover/link:w-2/3'}
                  ${'group-hover/link:w-2/3'}
                  ${'group-hover/link:w-2/3'}
                  ${'w-0 group-hover/link:w-2/3'}
                  ${'w-0 group-hover/link:w-2/3'}
                `}></span>
              </NavLink>
            </li>
          ))}
        </ul>

        
        {/* ---------- Right Icons ---------- */}
        <div className="flex items-center gap-6 sm:gap-8">
          
          {/* Search */}
          <button
            onClick={() => setShowsearch(true)}
            aria-label="Search products"
            className="cursor-pointer transition-transform duration-300 hover:scale-110 hover:text-indigo-600"
          >
            <img src={assets.search_icon} alt="Search" className="w-6" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative group/profile">
          <Link to='/login'>  <img 
              src={assets.profile_icon} 
              alt="Profile" 
              className="w-6 cursor-pointer transition-transform duration-300 hover:scale-110" 
            /></Link>
            {/* Animated dropdown panel */}
            <div className="absolute right-0 hidden pt-4 group-hover/profile:block animate-slideDown z-50">
              <div className="flex flex-col gap-1 w-40 py-3 px-5 bg-white border border-gray-100 rounded-lg shadow-xl text-gray-700 transition-opacity duration-300">
                <button className="text-left hover:text-indigo-600 transition-colors duration-200 py-1">My Profile</button>
                <button className="text-left hover:text-indigo-600 transition-colors duration-200 py-1">Orders</button>
                <div className="my-1 h-px bg-gray-100"></div>
                <button className="text-left hover:text-red-500 transition-colors duration-200 py-1">Logout</button>
              </div>
            </div>
          </div>

          
          {/* Cart */}
          <Link to="/cart" aria-label="View cart" className="relative transition-transform duration-300 hover:scale-110">
            <img src={assets.cart_icon} alt="Cart" className="w-6 min-w-5" />
            {/* Animated and better-styled count bubble */}
            <span className="absolute right-[-8px] bottom-[-8px] w-5 h-5 flex items-center justify-center bg-red-600 text-white rounded-full text-[10px] font-bold border-2 border-white transition-all duration-200 transform scale-100 group-hover:scale-110">
              {getCartCount()}
            </span>
          </Link>

          
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setVisible(true)}
            aria-label="Open menu"
            className="sm:hidden cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <img src={assets.menu_icon} alt="Menu" className="w-6" />
          </button>
        </div>
      </nav>

      {/* ---------- Mobile Slide Menu (FIXED) ---------- */}
      <div
        // 🌟 FIX: Used dynamic class 'top-[75px]' instead of 'top-0' to clear the fixed navbar
        className={`fixed ${NAVBAR_HEIGHT_CLASS} right-0 bottom-0 bg-white shadow-2xl overflow-y-auto transition-all duration-500 ease-in-out z-50
        ${visible ? "translate-x-0 w-3/4 max-w-xs" : "translate-x-full w-0"}`}
      >
        <div className="flex flex-col h-full text-gray-700">
          
          {/* Close button (Now fully visible) */}
          <button
            onClick={() => setVisible(false)}
            className="flex items-center gap-3 p-4 text-left border-b border-gray-100 bg-gray-50 hover:bg-gray-100 text-indigo-600 font-bold transition-colors duration-200"
          >
            <img
              src={assets.dropdown_icon}
              alt="Close menu"
              className="h-6 rotate-180 transition-transform duration-300 hover:rotate-[150deg]"
            />
            <span>Close Menu</span>
          </button>

          
          {/* Mobile Nav Links */}
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setVisible(false)}
              className={({ isActive }) =>
                `py-3 pl-6 pr-4 border-b border-gray-100 text-sm uppercase tracking-wider transition-all duration-200
                ${isActive ? "bg-indigo-50 text-indigo-700 font-semibold border-l-4 border-indigo-600" : "hover:bg-gray-50 text-gray-700"}`
              }
            >
              {label}
            </NavLink>
          ))}
          
          {/* Utility section */}
          <div className="mt-auto p-4 border-t border-gray-100">
            <button className="w-full py-2 text-sm font-semibold bg-indigo-600 text-white rounded-md transition-colors duration-300 hover:bg-indigo-700 shadow-md">
              Sign In
            </button>
          </div>
        </div>
      </div>
      
      {/* Custom Keyframe Styles (Ensure this is available globally in your project) */}
      <style>{`
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slideDown {
          animation: slideDown 0.25s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default Navbar;