import React from "react";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { loginSuccess } from "../../store/slices/authSlice";
import { toast } from "react-toastify";
import axios from "axios";
const Login = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    role: "employee",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // const mockUsers = [
  //   {
  //     id: 1,
  //     email: "admin@company.com",
  //     password: "admin123",
  //     role: "admin",
  //     name: "Admin User",
  //   },
  //   {
  //     id: 2,
  //     email: "hr@company.com",
  //     password: "hr123",
  //     role: "hr",
  //     name: "HR Manager",
  //   },
  //   {
  //     id: 3,
  //     email: "employee@company.com",
  //     password: "emp123",
  //     role: "employee",
  //     name: "John Doe",
  //   },
  // ];

  const handleLogin = (e) => {
    e.preventDefault();
    // const user = mockUsers.find(
    //   (u) =>
    //     u.email === credentials.email && u.password === credentials.password
    // );

    // if (user) {
    //   dispatch(loginSuccess(user));
    //   toast.success(`Welcome back, ${user.name}!`);
    //   navigate("/dashboard");
    // } else {
    //   toast.error("Invalid credentials!");

    // }

    const response = axios.post(
      "https://rwt-emp-backend.onrender.com/auth/login",
      {
        email: credentials.email,
        password: credentials.password,
      }

    );
    response
      .then((res) => {
        const user = res.data.data;
        dispatch(loginSuccess(user));
        // console.log("Login successful:", user);
        toast.success(`Welcome back, ${user.name}!`);
        navigate("/dashboard");

        localStorage.setItem("token", res.data.token);
      })
      .catch((error) => {
        console.error("Login error:", error);
        toast.error("Invalid credentials!");
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-3 sm:p-4 lg:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 lg:p-10 w-full max-w-sm sm:max-w-md lg:max-w-lg shadow-2xl border border-white/20 relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
        <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-pink-400/20 to-purple-600/20 rounded-full blur-xl"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-indigo-600/20 rounded-full blur-xl"></div>

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 200,
            damping: 15,
          }}
          className="text-center mb-6 sm:mb-8 relative z-10"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-cyan-400 via-blue-400 to-purple-600 rounded-full sm:rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
            {/* <span className="text-white text-lg sm:text-xl lg:text-2xl font-bold tracking-wider">
              EMS
            </span> */}
                <div className="w-12 h-12 bg-white-to-br from-cyan-500 via-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl animate-pulse">
                  <img src="https://saturnxdigital.com/SaturnXDigitalLogo_Transparent.png" alt="" />
                </div>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-3 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-blue-100/80 text-sm sm:text-base lg:text-lg font-medium">
            Sign in to your workspace
          </p>
        </motion.div>

        <form
          onSubmit={handleLogin}
          className="space-y-4 sm:space-y-6 relative z-10"
        >
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <label className="block text-white text-sm sm:text-base font-semibold mb-2 sm:mb-3">
              Email Address
            </label>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
              className="w-full px-4 sm:px-5 lg:px-6 py-3 sm:py-4 bg-white/10 border border-white/30 rounded-xl sm:rounded-2xl text-white placeholder-blue-200/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
              placeholder="Enter your email"
              required
            />
          </motion.div>

          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <label className="block text-white text-sm sm:text-base font-semibold mb-2 sm:mb-3">
              Password
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
              className="w-full px-4 sm:px-5 lg:px-6 py-3 sm:py-4 bg-white/10 border border-white/30 rounded-xl sm:rounded-2xl text-white placeholder-blue-200/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
              placeholder="Enter your password"
              required
            />
          </motion.div>

          <motion.button
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:from-cyan-400 hover:via-blue-500 hover:to-purple-500 transition-all duration-300 shadow-2xl hover:shadow-cyan-500/25 transform hover:-translate-y-1 mt-7"
          >
            Sign In to Dashboard
          </motion.button>
        </form>

      </motion.div>
    </div>
  );
};

export default Login;


// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { loginSuccess } from "../../store/slices/authSlice";
// import { toast } from "react-toastify";
// import axios from "axios";
// import {
//   FiMail,
//   FiLock,
//   FiEye,
//   FiEyeOff,
//   FiLogIn,
//   FiArrowRight,
// } from "react-icons/fi";

// const Login = () => {
//   const [credentials, setCredentials] = useState({
//     email: "",
//     password: "",
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isHovered, setIsHovered] = useState(false);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // const handleLogin = async (e) => {
//   //   e.preventDefault();
//   //   setIsLoading(true);

//   //   try {
//   //     const response = await axios.post(
//   //       "https://rwt-emp-backend.onrender.com/auth/login",
//   //       {
//   //         email: credentials.email,
//   //         password: credentials.password,
//   //       }
//   //     );

//   //     const user = response.data.data;
//   //     dispatch(loginSuccess(user));
//   //     localStorage.setItem("token", response.data.data.token);

//   //     // Success animation before navigation
//   //     await new Promise((resolve) => {
//   //       toast.success(`Welcome back, ${user.name}!`, {
//   //         position: "top-center",
//   //         autoClose: 2000,
//   //         hideProgressBar: true,
//   //         onClose: resolve,
//   //       });
//   //     });

//   //     navigate("/dashboard");
//   //   } catch (error) {
//   //     console.error("Login error:", error);
//   //     toast.error(error.response?.data?.message || "Invalid credentials!", {
//   //       position: "top-center",
//   //     });
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };

//   // Animation variants
  
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
  
//     try {
//       const response = await axios.post(
//         "https://rwt-emp-backend.onrender.com/auth/login",
//         {
//           email: credentials.email,
//           password: credentials.password,
//         }
//       );
  
//       const { data } = response.data;  // Destructure the response
//       const { token, ...userData } = data;  // Separate token from user data
  
//       // Dispatch login success with proper user object structure
//       dispatch(loginSuccess({
//         ...userData,
//         token: token  // Include token in the user object
//       }));
  
//       localStorage.setItem("token", token);
  
//       toast.success(`Welcome back, ${userData.name}!`, {
//         position: "top-center",
//         autoClose: 2000,
//         hideProgressBar: true,
//       });
  
//       navigate("/dashboard");
//     } catch (error) {
//       console.error("Login error:", error);
//       toast.error(
//         error.response?.data?.message || 
//         error.message || 
//         "Invalid credentials!",
//         { position: "top-center" }
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 100,
//         damping: 10,
//       },
//     },
//   };

//   const inputFocusVariants = {
//     unfocused: { scale: 1, boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)" },
//     focused: {
//       scale: 1.01,
//       boxShadow: "0px 4px 12px rgba(59, 130, 246, 0.25)",
//       transition: { duration: 0.2 },
//     },
//   };

//   const buttonHoverVariants = {
//     rest: {
//       backgroundPosition: "0% 50%",
//       boxShadow: "0 4px 6px rgba(79, 70, 229, 0.2)",
//     },
//     hover: {
//       backgroundPosition: "100% 50%",
//       boxShadow: "0 6px 8px rgba(79, 70, 229, 0.3)",
//       transition: {
//         duration: 0.8,
//         ease: "easeInOut",
//       },
//     },
//     tap: {
//       scale: 0.98,
//       boxShadow: "0 2px 4px rgba(79, 70, 229, 0.2)",
//     },
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
//       {/* Floating background elements with animation */}
//       <AnimatePresence>
//         {[...Array(5)].map((_, i) => (
//           <motion.div
//             key={i}
//             initial={{
//               opacity: 0,
//               y: Math.random() * 100 - 50,
//               x: Math.random() * 100 - 50,
//             }}
//             animate={{
//               opacity: [0.1, 0.2, 0.1],
//               y: Math.random() * 50 - 25,
//               x: Math.random() * 50 - 25,
//               transition: {
//                 duration: 10 + Math.random() * 10,
//                 repeat: Infinity,
//                 repeatType: "reverse",
//                 ease: "easeInOut",
//               },
//             }}
//             className="absolute inset-0 overflow-hidden pointer-events-none"
//           >
//             <div
//               className={`absolute w-${Math.floor(Math.random() * 20) + 10} h-${Math.floor(Math.random() * 20) + 10} rounded-full bg-blue-${Math.floor(Math.random() * 3) + 1}00 opacity-20`}
//             ></div>
//           </motion.div>
//         ))}
//       </AnimatePresence>

//       {/* Main Card */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={containerVariants}
//         className="relative w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden z-10"
//       >
//         {/* Decorative Elements */}
//         <motion.div
//           className="absolute inset-0 overflow-hidden"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.8 }}
//         >
//           <motion.div
//             className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100 rounded-full opacity-20"
//             animate={{
//               x: [-10, 0, -10],
//               y: [-5, 0, -5],
//               transition: {
//                 duration: 8,
//                 repeat: Infinity,
//                 repeatType: "reverse",
//                 ease: "easeInOut",
//               },
//             }}
//           ></motion.div>
//           <motion.div
//             className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-100 rounded-full opacity-20"
//             animate={{
//               x: [0, -10, 0],
//               y: [0, -5, 0],
//               transition: {
//                 duration: 10,
//                 repeat: Infinity,
//                 repeatType: "reverse",
//                 ease: "easeInOut",
//                 delay: 2,
//               },
//             }}
//           ></motion.div>
//         </motion.div>

//         {/* Header */}
//         <motion.div
//           className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-center"
//           initial={{ y: -50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ type: "spring", stiffness: 100 }}
//         >
//           <motion.div
//             className="flex justify-center mb-4"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <motion.div
//               className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg"
//               initial={{ rotate: -15, scale: 0.8 }}
//               animate={{ rotate: 0, scale: 1 }}
//               transition={{ type: "spring", stiffness: 300 }}
//             >
//               <img
//                 src="https://saturnxdigital.com/SaturnXDigitalLogo_Transparent.png"
//                 alt="Company Logo"
//                 className="w-12 h-12 object-contain"
//               />
//             </motion.div>
//           </motion.div>
//           <motion.h1
//             className="text-2xl font-bold text-white mb-1"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.2 }}
//           >
//             Welcome Back
//           </motion.h1>
//           <motion.p
//             className="text-blue-100"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//           >
//             Sign in to your account
//           </motion.p>
//         </motion.div>

//         {/* Form */}
//         <div className="p-8">
//           <motion.form
//             onSubmit={handleLogin}
//             className="space-y-6"
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//           >
//             {/* Email Field */}
//             <motion.div variants={itemVariants}>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-gray-700 mb-1"
//               >
//                 Email Address
//               </label>
//               <motion.div
//                 variants={inputFocusVariants}
//                 whileFocus="focused"
//                 whileHover="focused"
//                 animate="unfocused"
//                 className="relative"
//               >
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <FiMail className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   value={credentials.email}
//                   onChange={(e) =>
//                     setCredentials({ ...credentials, email: e.target.value })
//                   }
//                   className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 transition duration-150"
//                   placeholder="your@email.com"
//                 />
//               </motion.div>
//             </motion.div>

//             {/* Password Field */}
//             <motion.div variants={itemVariants}>
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-medium text-gray-700 mb-1"
//               >
//                 Password
//               </label>
//               <motion.div
//                 variants={inputFocusVariants}
//                 whileFocus="focused"
//                 whileHover="focused"
//                 animate="unfocused"
//                 className="relative"
//               >
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <FiLock className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   autoComplete="current-password"
//                   required
//                   value={credentials.password}
//                   onChange={(e) =>
//                     setCredentials({ ...credentials, password: e.target.value })
//                   }
//                   className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 transition duration-150"
//                   placeholder="••••••••"
//                 />
//                 <motion.button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                   onClick={() => setShowPassword(!showPassword)}
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                 >
//                   {showPassword ? (
//                     <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-500" />
//                   ) : (
//                     <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-500" />
//                   )}
//                 </motion.button>
//               </motion.div>
//               <motion.div
//                 className="mt-2 flex justify-end"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.4 }}
//               >
//                 <a
//                   href="#"
//                   className="text-sm text-blue-600 hover:text-blue-500"
//                 >
//                   Forgot password?
//                 </a>
//               </motion.div>
//             </motion.div>

//             {/* Submit Button */}
//             <motion.div variants={itemVariants}>
//               <motion.button
//                 type="submit"
//                 variants={buttonHoverVariants}
//                 initial="rest"
//                 whileHover="hover"
//                 whileTap="tap"
//                 disabled={isLoading}
//                 onHoverStart={() => setIsHovered(true)}
//                 onHoverEnd={() => setIsHovered(false)}
//                 className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-size-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 ${isLoading ? "opacity-75 cursor-not-allowed" : ""}`}
//                 style={{ backgroundSize: "200% auto" }}
//               >
//                 {isLoading ? (
//                   <>
//                     <svg
//                       className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       ></circle>
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       ></path>
//                     </svg>
//                     Signing in...
//                   </>
//                 ) : (
//                   <>
//                     <span className="mr-2">Sign In</span>
//                     <motion.div
//                       animate={{
//                         x: isHovered ? 5 : 0,
//                         transition: { type: "spring", stiffness: 500 },
//                       }}
//                     >
//                       <FiArrowRight />
//                     </motion.div>
//                   </>
//                 )}
//               </motion.button>
//             </motion.div>
//           </motion.form>
//         </div>

//         {/* Footer */}
//         <motion.div
//           className="bg-gray-50 px-8 py-4 border-t border-gray-200 text-center"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.6 }}
//         >
//           <p className="text-sm text-gray-600">
//             Don't have an account?{" "}
//             <a
//               href="#"
//               className="font-medium text-blue-600 hover:text-blue-500"
//             >
//               Contact admin
//             </a>
//           </p>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// };

// export default Login;
