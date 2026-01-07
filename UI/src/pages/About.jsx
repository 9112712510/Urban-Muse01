

// import React from "react";

// const AboutUs = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* -------- NAVBAR -------- */}
     
//       {/* -------- ABOUT US CONTENT -------- */}
//       <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12 space-y-12">
//         <h2 className="text-3xl font-bold tracking-tight text-center">
//           About <span className="text-pink-500">Us</span>
//         </h2>

//         {/* -------- SECTION 1: OUR STORY -------- */}
//         <section className="grid lg:grid-cols-2 gap-12 items-center bg-white p-8 rounded-xl shadow-md border border-gray-100">
//           <div>
//             <img
//               src="https://via.placeholder.com/500x350"
//               alt="Our Story"
//               className="w-full h-full object-cover rounded-lg"
//             />
//           </div>
//           <div>
//             <h3 className="text-2xl font-semibold mb-4">Our Story</h3>
//             <p className="text-gray-700">
//               FOREVER is a fashion-forward brand committed to creating timeless
//               and stylish clothing for every occasion. Our journey started with
//               a simple idea: make quality fashion accessible to everyone. Today,
//               we continue to innovate and deliver products that combine
//               comfort, style, and sustainability.
//             </p>
//           </div>
//         </section>

//         {/* -------- SECTION 2: OUR MISSION -------- */}
//         <section className="grid lg:grid-cols-2 gap-12 items-center bg-white p-8 rounded-xl shadow-md border border-gray-100">
//           <div className="order-last lg:order-first">
//             <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
//             <p className="text-gray-700">
//               We aim to empower individuals to express themselves through fashion.
//               Our mission is to deliver high-quality, eco-friendly products that
//               reflect your personality while keeping sustainability at the heart
//               of our brand.
//             </p>
//           </div>
//           <div>
//             <img
//               src="https://via.placeholder.com/500x350"
//               alt="Our Mission"
//               className="w-full h-full object-cover rounded-lg"
//             />
//           </div>
//         </section>

//         {/* -------- SECTION 3: OUR VALUES -------- */}
//         <section className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
//           <h3 className="text-2xl font-semibold mb-6 text-center">Our Values</h3>
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-700">
//             <div className="bg-gray-50 p-6 rounded-lg text-center shadow-sm">
//               <h4 className="font-semibold mb-2">Quality</h4>
//               <p>We maintain the highest standards to ensure long-lasting products.</p>
//             </div>
//             <div className="bg-gray-50 p-6 rounded-lg text-center shadow-sm">
//               <h4 className="font-semibold mb-2">Sustainability</h4>
//               <p>Our processes focus on eco-friendly materials and practices.</p>
//             </div>
//             <div className="bg-gray-50 p-6 rounded-lg text-center shadow-sm">
//               <h4 className="font-semibold mb-2">Customer Focus</h4>
//               <p>We prioritize our customers’ needs and provide exceptional service.</p>
//             </div>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default AboutUs;


// import React, { useState } from "react";

// const SignUp = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }
//     console.log("Sign Up Data:", formData);
//     alert("Signed up successfully!");
//     setFormData({ name: "", email: "", password: "", confirmPassword: "" });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
//       <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md border border-gray-100">
//         <h2 className="text-3xl font-bold mb-6 text-center">
//           Sign <span className="text-pink-500">Up</span>
//         </h2>
//         <form className="space-y-4" onSubmit={handleSubmit}>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Name</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Confirm Password</label>
//             <input
//               type="password"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               required
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
//             />
//           </div>
//           <button
//             type="submit"
//             className="w-full bg-black text-white py-3 rounded-md font-medium uppercase tracking-wide hover:bg-gray-800 transition"
//           >
//             Sign Up
//           </button>
//         </form>
//         <p className="mt-4 text-center text-gray-600">
//           Already have an account?{" "}
//           <a href="/signin" className="text-pink-500 hover:underline">
//             Sign In
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SignUp;

import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom"; // <--- 🌟 CORRECTED IMPORT HERE 🌟

// Hook for scroll-based animation (must be in a separate file like useInView.js in a real project)
const useInView = (options) => {
  const ref = useRef(null);
  const [inView, setInView] = React.useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        // Optionally unobserve after the first view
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

// Component for an animated section (encapsulates logic)
const AnimatedSection = ({ children, delay = 0 }) => {
  const [ref, inView] = useInView({ threshold: 0.3 });
  
  // Custom class for fade-in and subtle lift animation
  const animationClass = inView 
    ? `opacity-100 translate-y-0 transition-all duration-700 ease-out delay-[${delay}ms]` 
    : 'opacity-0 translate-y-10';

  return (
    <div ref={ref} className={`${animationClass} transform`}>
      {children}
    </div>
  );
};


const AboutUs = () => {
  // Define a distinct accent color for elegance
  const ACCENT_COLOR = "text-fuchsia-600";
  const ACCENT_BG = "bg-fuchsia-50";

  return (
    <div className="min-h-screen bg-white">
      {/* Note: The actual Navbar component would be imported and placed here */}
      <div className="h-20 sm:h-24"></div> {/* Spacer for fixed Navbar */}

      {/* -------- ABOUT US CONTENT -------- */}
      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-16 space-y-20">
        
        {/* Animated Main Title */}
        <AnimatedSection>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-center text-gray-900">
            Discover Our <span className={`${ACCENT_COLOR}`}>Legacy</span>
          </h1>
          <p className="mt-4 text-center text-xl text-gray-500 max-w-3xl mx-auto">
            We are more than just a brand; we are a commitment to quality, style, and a sustainable future.
          </p>
        </AnimatedSection>
        
        {/* ----------------------------------- */}
        {/* -------- SECTION 1: OUR STORY -------- */}
        {/* ----------------------------------- */}
        <AnimatedSection delay={200}>
          <section className="grid lg:grid-cols-2 gap-16 items-center bg-white">
            <div className="order-last lg:order-first">
              <h3 className="text-3xl font-bold mb-6 text-gray-900">
                The Beginning of <span className={`${ACCENT_COLOR}`}>Our Story</span>
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                FOREVER is a fashion-forward brand committed to creating timeless
                and stylish clothing for every occasion. Our journey started with
                a simple idea: **make quality fashion accessible to everyone.** Today,
                we continue to innovate and deliver products that combine
                comfort, style, and sustainability, setting new standards in modern apparel.
              </p>
            </div>
            {/* Image with subtle 3D lift/shadow */}
            <div className="shadow-2xl rounded-2xl overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
              <img
                src="https://via.placeholder.com/500x350/F4F4F4/333333?text=OUR+STORY"
                alt="Our Story"
                className="w-full h-96 object-cover"
              />
            </div>
          </section>
        </AnimatedSection>

        {/* ----------------------------------- */}
        {/* -------- SECTION 2: OUR MISSION -------- */}
        {/* ----------------------------------- */}
        <AnimatedSection delay={400}>
          <section className="grid lg:grid-cols-2 gap-16 items-center bg-white">
            <div className="shadow-2xl rounded-2xl overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
              <img
                src="https://via.placeholder.com/500x350/F4F4F4/333333?text=OUR+MISSION"
                alt="Our Mission"
                className="w-full h-96 object-cover"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-900">
                Driven by a <span className={`${ACCENT_COLOR}`}>Purpose</span>
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                We aim to **empower individuals to express themselves** through fashion.
                Our mission is to deliver high-quality, eco-friendly products that
                reflect your personality while keeping **sustainability at the heart**
                of our brand. We believe style should never compromise the future of our planet.
              </p>
            </div>
          </section>
        </AnimatedSection>

        {/* ----------------------------------- */}
        {/* -------- SECTION 3: OUR VALUES -------- */}
        {/* ----------------------------------- */}
        <AnimatedSection delay={600}>
          <section className={`p-10 rounded-3xl shadow-2xl border-2 border-fuchsia-100 ${ACCENT_BG}`}>
            <h3 className="text-3xl font-bold mb-10 text-center text-gray-900">
              The <span className={`${ACCENT_COLOR}`}>Values</span> That Define Us
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-gray-700">
              
              {/* Value Card 1: Quality */}
              <div className="bg-white p-8 rounded-xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:translate-y-[-5px]">
                <span className={`text-4xl ${ACCENT_COLOR} mb-3 block`}>✨</span>
                <h4 className="text-xl font-extrabold mb-2 text-gray-900">Quality First</h4>
                <p>We maintain the highest standards to ensure long-lasting products, offering style that truly endures.</p>
              </div>
              
              {/* Value Card 2: Sustainability */}
              <div className="bg-white p-8 rounded-xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:translate-y-[-5px]" style={{ transitionDelay: '50ms' }}>
                <span className={`text-4xl ${ACCENT_COLOR} mb-3 block`}>🌿</span>
                <h4 className="text-xl font-extrabold mb-2 text-gray-900">Eco-Conscious</h4>
                <p>Our processes are focused on eco-friendly materials and ethical practices across our entire supply chain.</p>
              </div>
              
              {/* Value Card 3: Customer Focus */}
              <div className="bg-white p-8 rounded-xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:translate-y-[-5px]" style={{ transitionDelay: '100ms' }}>
                <span className={`text-4xl ${ACCENT_COLOR} mb-3 block`}>💖</span>
                <h4 className="text-xl font-extrabold mb-2 text-gray-900">Client Priority</h4>
                <p>We prioritize our customers’ needs, providing not just clothing, but an exceptional, personalized shopping experience.</p>
              </div>
            </div>
          </section>
        </AnimatedSection>
        
        {/* Contact/CTA Section */}
        <AnimatedSection delay={800}>
          <div className="text-center pt-10">
            {/* CORRECTED: The Link component is now available */}
            <Link to="/contact" className={`inline-flex items-center justify-center px-8 py-3 border border-transparent text-lg font-medium rounded-lg text-white ${ACCENT_COLOR.replace('text', 'bg')} hover:bg-fuchsia-700 transition-colors duration-300 shadow-xl hover:shadow-2xl`}>
              Connect With Us
            </Link>
          </div>
        </AnimatedSection>

      </main>
      
      {/* NOTE: In a real project, you would need to define the `useInView` hook 
        in a separate file and import it. I've included it here for a single, complete file.
      */}
    </div>
  );
};

export default AboutUs;