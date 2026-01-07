/*import React from 'react'

const Login = () => {
  return (
    <div>Login</div>
  )
}

export default Login*/


// import React, { useState } from "react";

// const SignIn = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Sign In Data:", formData);
//     alert("Signed in successfully!");
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
//       <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md border border-gray-100">
//         <h2 className="text-3xl font-bold mb-6 text-center">
//           Sign <span className="text-pink-500">In</span>
//         </h2>
//         <form className="space-y-4" onSubmit={handleSubmit}>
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
//           <button
//             type="submit"
//             className="w-full bg-black text-white py-3 rounded-md font-medium uppercase tracking-wide hover:bg-gray-800 transition"
//           >
//             Sign In
//           </button>
//         </form>
//         <p className="mt-4 text-center text-gray-600">
//           Don't have an account?{" "}
//           <a href="/signup" className="text-pink-500 hover:underline">
//             Sign Up
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SignIn;



import React, { useState } from 'react'

const Login = () => {

  const[currentState, setCurrentSet] = useState('Sign Up');

  const onSubmitHandler = async(event) => {
    event.preventDefault();

  }

  return (
      <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
        <div className='inline-flex items-center gap-2 mb-2 mt-10'>
          <p className='prata-regular text-3xl'>{currentState}</p>
          <hr className='border-none h-[1.5px] w-8 bg-gray-800 '/>
        </div>

        {currentState === 'Login' ? '' : <input type='text' className='w-full px-3 py-2 border border-gray-800' placeholder='Name' required/> }
        <input type='email' className='w-full px-3 py-2 border border-gray-800' placeholder='Email' required/>
        <input type='password' className='w-full px-3 py-2 border border-gray-800' placeholder='Password' required/>
       
       <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot your password?</p>
        {
          currentState === 'Login'
          ? <p onClick={()=>setCurrentSet('Sign Up')} className='cursor-pointer'>Create account</p>
          : <p onClick={()=>setCurrentSet('Login')} className='cursor-pointer'>Login Here</p>
        }
       </div>
       <button className='bg-black text-white font-light px-8 py-2 mt-4 '>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>

      </form>
  )
}

export default Login
