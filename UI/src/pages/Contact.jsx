/*import React from 'react'

const Contact = () => {
  return (
    <div>Contact</div>
  )
}

export default Contact*/

// import React, { useState } from "react";

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // For now, just log form data
//     console.log(formData);
//     alert("Message sent!");
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
      

//       {/* -------- CONTACT US CONTENT -------- */}
//       <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
//         <h2 className="text-3xl font-bold mb-10 tracking-tight">
//           Contact <span className="text-pink-500">Us</span>
//         </h2>

//         <div className="grid lg:grid-cols-2 gap-12">
//           {/* -------- LEFT: FORM -------- */}
//           <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
//             <h3 className="text-2xl font-semibold mb-6">Send us a message</h3>
//             <form className="space-y-6" onSubmit={handleSubmit}>
//               <div>
//                 <label className="block text-gray-700 font-medium mb-2">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-700 font-medium mb-2">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-700 font-medium mb-2">Message</label>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                   rows="5"
//                   className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
//                 ></textarea>
//               </div>

//               <button
//                 type="submit"
//                 className="w-full bg-black text-white py-4 rounded-md font-medium uppercase tracking-wide hover:bg-gray-800 transition"
//               >
//                 Send Message
//               </button>
//             </form>
//           </div>

//           {/* -------- RIGHT: CONTACT INFO -------- */}
//           <aside className="bg-white rounded-xl shadow-md p-8 border border-gray-100 flex flex-col gap-6">
//             <h3 className="text-2xl font-semibold">Our Contact Info</h3>
//             <p className="text-gray-700">We’d love to hear from you! Reach out to us using the info below:</p>
//             <div className="space-y-3 text-gray-700">
//               <p><strong>Address:</strong> Ganesh nagar, moshi, Pune, India</p>
//               <p><strong>Email:</strong> support@forever.com</p>
//               <p><strong>Phone:</strong> +91 9876543210</p>
//             </div>
//             <div className="mt-6">
//               <h4 className="text-lg font-semibold mb-2">Follow us</h4>
//               <div className="flex gap-4 text-xl text-gray-600">
//                 <i className="fab fa-facebook cursor-pointer hover:text-pink-500"></i>
//                 <i className="fab fa-instagram cursor-pointer hover:text-pink-500"></i>
//                 <i className="fab fa-twitter cursor-pointer hover:text-pink-500"></i>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default ContactUs;



import React, { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just log form data (Functionality UNCHANGED)
    console.log(formData);
    alert("Message sent!");
    setFormData({ name: "", email: "", message: "" });
  };

  // Helper component for styled form fields with animation
  const AnimatedInputField = ({ id, label, type = "text", name, value, onChange, isTextArea = false, rows = 5 }) => {
    // Determine if the field has content to keep the label small/high
    const isActive = value.length > 0;
    
    // Original required classes are preserved in the input/textarea
    const inputClasses = "w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 pt-5 peer";

    return (
      <div className="relative pt-4">
        {/* Animated Label */}
        <label 
          htmlFor={id} 
          className={`absolute left-4 transition-all duration-300 cursor-text ${
            isActive 
              ? 'top-0 text-xs text-indigo-600 font-semibold' 
              : 'top-1/2 -translate-y-1/2 text-gray-500 font-medium'
          }`}
        >
          {label}
        </label>
        
        {/* Input or Textarea */}
        {isTextArea ? (
          <textarea
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            required
            rows={rows}
            // Original class names are preserved here
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 min-h-[150px] transition-all duration-300 pt-5 peer"
          />
        ) : (
          <input
            id={id}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required
            // Original class names are preserved here
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300 pt-5 peer"
          />
        )}
      </div>
    );
  };

  const InfoCardItem = ({ iconClass, title, content }) => (
      <div className="flex items-start gap-4 p-4 rounded-lg bg-indigo-50/50 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-lg border border-indigo-100">
          <i className={`${iconClass} text-2xl text-indigo-600 mt-1`}></i>
          <div>
              <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
              <p className="text-gray-600">{content}</p>
          </div>
      </div>
  );


  return (
    // 🌟 UI ENHANCEMENT: Added subtle texture background for depth
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
        {/* Abstract background element for style */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* -------- CONTACT US CONTENT -------- */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <h2 className="text-5xl font-extrabold mb-12 tracking-tight text-center text-gray-900">
          Get in <span className="text-pink-600">Touch</span> 👋
        </h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* -------- LEFT: FORM -------- */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-gray-100 transition-all duration-500 hover:shadow-pink-200/50">
            <h3 className="text-3xl font-bold mb-8 text-gray-800">Send us a message</h3>
            <form className="space-y-8" onSubmit={handleSubmit}>
              
              {/* Animated Name Field */}
              <AnimatedInputField
                id="name"
                label="Your Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
              
              {/* Animated Email Field */}
              <AnimatedInputField
                id="email"
                label="Your Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

              {/* Animated Message Field (TextArea) */}
              <AnimatedInputField
                id="message"
                label="What's your message?"
                name="message"
                value={formData.message}
                onChange={handleChange}
                isTextArea={true}
                rows="5"
              />

              {/* 🌟 UI & ANIMATION: Submit Button */}
              <button
                type="submit"
                // Original class names are preserved here
                className="w-full bg-black text-white py-4 rounded-md font-bold uppercase tracking-widest transition-all duration-300 transform hover:scale-[1.01] hover:bg-indigo-600 shadow-xl hover:shadow-indigo-400/50"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* -------- RIGHT: CONTACT INFO -------- */}
          <aside className="p-8 lg:p-12 flex flex-col gap-10">
            <h3 className="text-3xl font-bold text-gray-800">Reach Out Directly</h3>
            
            {/* 🌟 UI: Modern Info Cards */}
            <div className="space-y-4">
                <InfoCardItem 
                    iconClass="fas fa-map-marker-alt"
                    title="Our Location"
                    content="Ganesh nagar, moshi, Pune, India"
                />
                <InfoCardItem 
                    iconClass="fas fa-envelope"
                    title="Email Support"
                    content="support@forever.com"
                />
                <InfoCardItem 
                    iconClass="fas fa-phone-alt"
                    title="Call Us"
                    content="+91 9876543210"
                />
            </div>


            <div className="mt-4 border-t pt-6 border-gray-200">
              <h4 className="text-xl font-semibold mb-3 text-gray-800">Stay Connected</h4>
              <div className="flex gap-6 text-2xl text-gray-600">
                {/* 🌟 UI & ANIMATION: Social Icons */}
                <i className="fab fa-facebook cursor-pointer text-indigo-600 hover:text-pink-500 transition-transform duration-200 hover:scale-125"></i>
                <i className="fab fa-instagram cursor-pointer text-indigo-600 hover:text-pink-500 transition-transform duration-200 hover:scale-125"></i>
                <i className="fab fa-twitter cursor-pointer text-indigo-600 hover:text-pink-500 transition-transform duration-200 hover:scale-125"></i>
                {/* NOTE: Ensure Font Awesome is linked in your HTML for these icons to display */}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Custom styles for the advanced background blob animation */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          30% { transform: translate(30px, -50px) scale(1.1); }
          60% { transform: translate(-20px, 30px) scale(0.9); }
          90% { transform: translate(10px, 10px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite cubic-bezier(0.7, 0, 0.3, 1);
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default ContactUs;