// import React from "react";
// import { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   XMarkIcon,
//   UserPlusIcon,
//   PencilIcon,
// } from "@heroicons/react/24/outline";
// import axios from "axios";

// const EmployeeModal = ({ isOpen, onClose, onSave, employee }) => {
//   const { darkMode } = useSelector((state) => state.theme);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "employee",
//     phone: "",
//     department: "",
//     birthday: "",
//     status: "active",
//   });
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (employee) {
//       setFormData({
//         name: employee.name,
//         email: employee.email,
//         role: employee.role,
//         phone: employee.phone,
//         department: employee.department || "",
//         birthday: employee.birthday || "",
//         status: employee.status || "active",
//         password: "",
//       });
//     } else {
//       setFormData({
//         name: "",
//         email: "",
//         role: "employee",
//         phone: "",
//         department: "",
//         birthday: "",
//         status: "active",
//         password: "",
//       });
//     }
//     setError("");
//   }, [employee, isOpen]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (
//       !formData.name ||
//       !formData.email ||
//       !formData.phone ||
//       !formData.role ||
//       !formData.department
//     ) {
//       setError("All fields are required");
//       return;
//     }

//     if (!employee && !formData.password) {
//       setError("Password is required");
//       return;
//     }

//     const token =
//       localStorage.getItem("token") ||
//       document.cookie
//         .split("; ")
//         .find((row) => row.startsWith("token="))
//         ?.split("=")[1];

//     const url = employee
//       ? `https://rwt-emp-backend.onrender.com/admin/users/${employee._id}`
//       : "https://rwt-emp-backend.onrender.com/admin/users";
//     const method = employee ? "put" : "post";

//     try {
//       const dataToSend = {
//         ...formData,
//         ...(!employee && { password: formData.password }),
//         avatar: "/placeholder.svg?height=40&width=40",
//       };

//       // For updates, remove password if empty
//       if (employee && !formData.password) {
//         delete dataToSend.password;
//       }

//       const response = await axios({
//         method,
//         url,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         data: dataToSend,
//       });

//       onSave(response.data);
//       onClose();
//     } catch (error) {
//       console.error(
//         "Error saving employee:",
//         error.response?.data || error.message
//       );
//       setError(error.response?.data?.message || "Failed to save employee");
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/60 backdrop-blur-sm"
//             onClick={onClose}
//           />

//           <motion.div
//             initial={{ scale: 0.8, opacity: 0, y: 50 }}
//             animate={{ scale: 1, opacity: 1, y: 0 }}
//             exit={{ scale: 0.8, opacity: 0, y: 50 }}
//             transition={{ type: "spring", stiffness: 300, damping: 25 }}
//             className={`relative ${
//               darkMode
//                 ? "bg-gradient-to-br from-gray-900/95 to-slate-900/95 border-gray-700/50"
//                 : "bg-gradient-to-br from-white/95 to-emerald-50/95 border-emerald-200/50"
//             } rounded-3xl p-6 sm:p-8 max-w-lg w-full mx-4 shadow-2xl border backdrop-blur-xl overflow-hidden`}
//           >
//             {/* Background decoration */}
//             <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5"></div>
//             <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-emerald-400/10 to-teal-600/10 rounded-full blur-3xl"></div>

//             <div className="relative z-10">
//               <div className="flex justify-between items-center mb-6 sm:mb-8">
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl shadow-lg">
//                     {employee ? (
//                       <PencilIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
//                     ) : (
//                       <UserPlusIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
//                     )}
//                   </div>
//                   <div>
//                     <h2
//                       className={`text-xl sm:text-2xl lg:text-3xl font-bold ${
//                         darkMode ? "text-white" : "text-gray-900"
//                       }`}
//                     >
//                       {employee ? "✏️ Edit Employee" : "➕ Add Employee"}
//                     </h2>
//                     <p
//                       className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
//                     >
//                       {employee
//                         ? "Update employee information"
//                         : "Add new team member"}
//                     </p>
//                   </div>
//                 </div>
//                 <motion.button
//                   whileHover={{ scale: 1.1, rotate: 90 }}
//                   whileTap={{ scale: 0.9 }}
//                   onClick={onClose}
//                   className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
//                 >
//                   <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-300" />
//                 </motion.button>
//               </div>

//               {error && (
//                 <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">
//                   {error}
//                 </div>
//               )}

//               <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
//                   <div className="sm:col-span-2">
//                     <label
//                       className={`block text-sm sm:text-base font-semibold mb-3 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       👤 Full Name
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                           : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       placeholder="Enter full name"
//                       required
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label
//                       className={`block text-sm sm:text-base font-semibold mb-3 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       📧 Email Address
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                           : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       placeholder="Enter email address"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label
//                       className={`block text-sm sm:text-base font-semibold mb-3 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       🏷️ Role
//                     </label>
//                     <select
//                       name="role"
//                       value={formData.role}
//                       onChange={handleChange}
//                       className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white"
//                           : "bg-white/80 border-gray-300/50 text-gray-900"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       required
//                     >
//                       <option value="employee">👨‍💼 Employee</option>
//                       <option value="manager">👥 HR Manager</option>
//                       <option value="admin">⚡ Administrator</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label
//                       className={`block text-sm sm:text-base font-semibold mb-3 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       🏢 Department
//                     </label>
//                     <input
//                       type="text"
//                       name="department"
//                       value={formData.department}
//                       onChange={handleChange}
//                       className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                           : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       placeholder="Enter department"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label
//                       className={`block text-sm sm:text-base font-semibold mb-3 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       📱 Phone
//                     </label>
//                     <input
//                       type="text"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                           : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       placeholder="Enter phone number"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label
//                       className={`block text-sm sm:text-base font-semibold mb-3 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       🎂 Birthday
//                     </label>
//                     <input
//                       type="date"
//                       name="birthday"
//                       value={formData.birthday}
//                       onChange={handleChange}
//                       className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white"
//                           : "bg-white/80 border-gray-300/50 text-gray-900"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                     />
//                   </div>

//                   <div>
//                     <label
//                       className={`block text-sm sm:text-base font-semibold mb-3 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       📊 Status
//                     </label>
//                     <select
//                       name="status"
//                       value={formData.status}
//                       onChange={handleChange}
//                       className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white"
//                           : "bg-white/80 border-gray-300/50 text-gray-900"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                     >
//                       <option value="active">✅ Active</option>
//                       <option value="inactive">❌ Inactive</option>
//                       <option value="on_leave">🌴 On Leave</option>
//                     </select>
//                   </div>

//                   {!employee && (
//                     <div className="sm:col-span-2">
//                       <label
//                         className={`block text-sm sm:text-base font-semibold mb-3 ${
//                           darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                       >
//                         🔑 Password
//                       </label>
//                       <input
//                         type="password"
//                         name="password"
//                         value={formData.password}
//                         onChange={handleChange}
//                         className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border text-sm sm:text-base ${
//                           darkMode
//                             ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                             : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                         } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                         placeholder="Enter password"
//                         required={!employee}
//                       />
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6">
//                   <motion.button
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.98 }}
//                     type="submit"
//                     className="flex-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 flex items-center justify-center space-x-2"
//                   >
//                     <span>
//                       {employee ? "💾 Update Employee" : "➕ Add Employee"}
//                     </span>
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.98 }}
//                     type="button"
//                     onClick={onClose}
//                     className={`flex-1 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-all duration-300 ${
//                       darkMode
//                         ? "bg-gray-700 text-white hover:bg-gray-600"
//                         : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                     }`}
//                   >
//                     ❌ Cancel
//                   </motion.button>
//                 </div>
//               </form>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default EmployeeModal;

// import React, { useRef } from "react";
// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useProfileUpload } from "../../hooks/useProfileUpload";
// import { updateEmployeeAPI, uploadProfilePicture } from "../../store/slices/employeeSlice";

// import { motion, AnimatePresence } from "framer-motion";
// import {
//   XMarkIcon,
//   UserPlusIcon,
//   PencilIcon,
//   UserIcon,
// } from "@heroicons/react/24/outline";
// import axios from "axios";

// const EmployeeModal = ({ isOpen, onClose, onSave = () => {}, employee }) => {
//   const dispatch = useDispatch();

//   const { darkMode } = useSelector((state) => state.theme);
//   const { user } = useSelector((state) => state.auth);

//   const canAdmin = user?.role === "admin";

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "employee",
//     phone: "",
//     department: "",
//     birthday: "",
//     status: "active",
//     profilePic: "",
//   });
//   const [error, setError] = useState("");
//   const [uploading, setUploading] = useState(false);
//   const { handleUpload, uploading: isUploading } = useProfileUpload();
//   const [previewImage, setPreviewImage] = useState("");
//   const fileInputRef = useRef(null);

//   const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 640);
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     if (employee) {
//       setFormData({
//         name: employee.name,
//         email: employee.email,
//         role: employee.role,
//         phone: employee.phone,
//         department: employee.department || "",
//         birthday: employee.birthday || "",
//         status: employee.status || "active",
//         password: "",
//       });
//     } else {
//       setFormData({
//         name: "",
//         email: "",
//         role: "employee",
//         phone: "",
//         department: "",
//         birthday: "",
//         status: "active",
//         password: "",
//       });
//     }
//     setError("");
//   }, [employee, isOpen]);

//   // Handle file selection
//   // const handleFileChange = async (e) => {
//   //   const file = e.target.files[0];
//   //   if (!file) return;

//   //   // Check file type and size
//   //   if (!file.type.match("image.*")) {
//   //     setError("Please select an image file");
//   //     return;
//   //   }
//   //   if (file.size > 10 * 1024 * 1024) {
//   //     // 10MB limit
//   //     setError("Image size should be less than 2MB");
//   //     return;
//   //   }

//   //   // Create preview
//   //   const reader = new FileReader();
//   //   reader.onloadend = () => {
//   //     setPreviewImage(reader.result);
//   //   };
//   //   reader.readAsDataURL(file);

//   //   // Upload to your backend
//   //   setUploading(true);
//   //   try {
//   //     const formData = new FormData();
//   //     formData.append("profile", file);

//   //     const token =
//   //       localStorage.getItem("token") ||
//   //       document.cookie
//   //         .split("; ")
//   //         .find((row) => row.startsWith("token="))
//   //         ?.split("=")[1];

//   //     const response = await axios.post(
//   //       "https://rwt-emp-backend.onrender.com/admin/users/profile/", // Your upload endpoint
//   //       formData,
//   //       {
//   //         headers: {
//   //           "Content-Type": "multipart/form-data",
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //       }
//   //     );

//   //     setFormData((prev) => ({
//   //       ...prev,
//   //       profilePic: response.data.url, // Assuming your backend returns the image URL
//   //     }));
//   //     setError("");
//   //   } catch (err) {
//   //     console.error("Upload error:", err);
//   //     setError("Failed to upload image");
//   //   } finally {
//   //     setUploading(false);
//   //   }
//   // };

//   const handleFileChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     // Create preview
//     const reader = new FileReader();
//     reader.onloadend = () => setPreviewImage(reader.result);
//     reader.readAsDataURL(file);

//     // Upload to server if editing existing employee
//     if (employee?._id) {
//       const success = await handleUpload(employee._id, file);
//       if (success) {
//         setFormData((prev) => ({
//           ...prev,
//           profilePic: previewImage, // Update with new image
//         }));
//       }
//     } else {
//       // For new employee, we'll handle the upload when the form is submitted
//       setFormData((prev) => ({
//         ...prev,
//         profilePic: file, // Store the file object to upload later
//       }));
//     }
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();

//   //   if (
//   //     !formData.name ||
//   //     !formData.email ||
//   //     !formData.phone ||
//   //     !formData.role ||
//   //     !formData.department
//   //   ) {
//   //     setError("All fields are required");
//   //     return;
//   //   }

//   //   if (!employee && !formData.password) {
//   //     setError("Password is required");
//   //     return;
//   //   }

//   //   const token =
//   //     localStorage.getItem("token") ||
//   //     document.cookie
//   //       .split("; ")
//   //       .find((row) => row.startsWith("token="))
//   //       ?.split("=")[1];

//   //   // const url = employee
//   //   //   ? `https://rwt-emp-backend.onrender.com/admin/users/${employee._id}`
//   //   //   : "https://rwt-emp-backend.onrender.com/admin/users";

//   //   const url = employee
//   //     ? `http://localhost:8000/admin/users/${employee._id}`
//   //     : "http://localhost:8000/admin/users";

//   //   const method = employee ? "put" : "post";

//   //   try {
//   //     const dataToSend = {
//   //       ...formData,
//   //       ...(!employee && { password: formData.password }),
//   //       avatar: "/placeholder.svg?height=40&width=40",
//   //     };

//   //     // For updates, remove password if empty
//   //     if (employee && !formData.password) {
//   //       delete dataToSend.password;
//   //     }

//   //     const response = await axios({
//   //       method,
//   //       url,
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //       data: dataToSend,
//   //     });

//   //     if (typeof onSave === "function") {
//   //       onSave(response.data);
//   //     }

//   //     onClose();
//   //     // return response.data;
//   //   } catch (error) {
//   //     console.error(
//   //       "Error saving employee:",
//   //       error.response?.data || error.message
//   //     );
//   //     setError(error.response?.data?.message || "Failed to save employee");
//   //   }
//   // };

//   // Update your useEffect to set preview if editing employee

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // For new employees, upload profile picture first
//     if (!employee?._id && formData.profilePic instanceof File) {
//       const formDataWithFile = new FormData();
//       formDataWithFile.append("media", formData.profilePic);

//       try {
//         const uploadResponse = await dispatch(
//           uploadProfilePicture({
//             userId: "new", // Your backend should handle this
//             file: formData.profilePic,
//           })
//         ).unwrap();

//         // Update form data with the uploaded image URL
//         setFormData((prev) => ({
//           ...prev,
//           profilePic: uploadResponse.profilePic,
//         }));

//         // Continue with employee creation
//         await dispatch(
//           updateEmployeeAPI({
//             id: employee?._id,
//             data: {
//               ...formData,
//               profilePic: uploadResponse.profilePic,
//             },
//           })
//         );

//         onClose();
//       } catch (error) {
//         console.error("Error:", error);
//       }
//     } else {
//       // For existing employees or without profile picture
//       try {
//         await dispatch(
//           updateEmployeeAPI({
//             id: employee?._id,
//             data: formData,
//           })
//         ).unwrap();
//         onClose();
//       } catch (error) {
//         console.error("Error:", error);
//       }
//     }
//   };

//   useEffect(() => {
//     if (employee) {
//       setFormData({
//         ...employee,
//         password: "",
//       });
//       if (employee.profilePic) {
//         setPreviewImage(employee.profilePic);
//       }
//     } else {
//       setFormData({
//         name: "",
//         email: "",
//         password: "",
//         role: "employee",
//         phone: "",
//         department: "",
//         birthday: "",
//         status: "active",
//         profilePic: "",
//       });
//       setPreviewImage("");
//     }
//     setError("");
//   }, [employee, isOpen]);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6">
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/60 backdrop-blur-sm"
//             onClick={onClose}
//           />

//           <motion.div
//             initial={{ scale: 0.8, opacity: 0, y: 50 }}
//             animate={{ scale: 1, opacity: 1, y: 0 }}
//             exit={{ scale: 0.8, opacity: 0, y: 50 }}
//             transition={{ type: "spring", stiffness: 300, damping: 25 }}
//             className={`relative ${
//               darkMode
//                 ? "bg-gradient-to-br from-gray-900/95 to-slate-900/95 border-gray-700/50"
//                 : "bg-gradient-to-br from-white/95 to-emerald-50/95 border-emerald-200/50"
//             } rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-6 max-w-full w-full mx-2 sm:mx-4 md:max-w-lg shadow-2xl border backdrop-blur-xl overflow-y-auto`}
//             style={{
//               maxHeight: "90vh",
//               margin: isMobile ? "0.5rem" : "1.5rem",
//             }}
//           >
//             {/* Background decoration */}
//             <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5"></div>
//             <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-emerald-400/10 to-teal-600/10 rounded-full blur-3xl"></div>

//             <div className="relative z-10">
//               <div className="flex justify-between items-center mb-4 sm:mb-6">
//                 <div className="flex items-center space-x-2 sm:space-x-4">
//                   <div className="p-2 sm:p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl sm:rounded-2xl shadow-lg">
//                     {employee ? (
//                       <PencilIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
//                     ) : (
//                       <UserPlusIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
//                     )}
//                   </div>
//                   <div>
//                     <h2
//                       className={`text-lg sm:text-xl md:text-2xl font-bold ${
//                         darkMode ? "text-white" : "text-gray-900"
//                       }`}
//                     >
//                       {employee ? "✏️ Edit Employee" : "➕ Add Employee"}
//                     </h2>
//                     <p
//                       className={`text-xs sm:text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
//                     >
//                       {employee
//                         ? "Update employee information"
//                         : "Add new team member"}
//                     </p>
//                   </div>
//                 </div>
//                 <motion.button
//                   whileHover={{ scale: 1.1, rotate: 90 }}
//                   whileTap={{ scale: 0.9 }}
//                   onClick={onClose}
//                   className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
//                 >
//                   <XMarkIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600 dark:text-gray-300" />
//                 </motion.button>
//               </div>

//               {error && (
//                 <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg text-xs sm:text-sm">
//                   {error}
//                 </div>
//               )}

//               <form
//                 onSubmit={handleSubmit}
//                 className="space-y-3 sm:space-y-4 md:space-y-6"
//               >
//                 <div className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-6">
//                   <div className="flex flex-col items-center mb-4">
//                     <div
//                       className={`relative w-24 h-24 rounded-full border-2 ${
//                         darkMode ? "border-gray-600" : "border-gray-300"
//                       } overflow-hidden cursor-pointer`}
//                       onClick={() => fileInputRef.current.click()}
//                     >
//                       {previewImage || formData.profilePic ? (
//                         <img
//                           src={previewImage || formData.profilePic}
//                           alt="Profile preview"
//                           className="w-full h-full object-cover"
//                         />
//                       ) : (
//                         <div
//                           className={`w-full h-full flex items-center justify-center ${
//                             darkMode ? "bg-gray-700" : "bg-gray-100"
//                           }`}
//                         >
//                           <UserIcon className="w-12 h-12 text-gray-400" />
//                         </div>
//                       )}
//                       {uploading && (
//                         <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
//                           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
//                         </div>
//                       )}
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => fileInputRef.current.click()}
//                       className={`mt-2 text-sm ${
//                         darkMode ? "text-emerald-400" : "text-emerald-600"
//                       } font-medium`}
//                     >
//                       {formData.profilePic ? "Change photo" : "Upload photo"}
//                     </button>
//                     <input
//                       type="file"
//                       ref={fileInputRef}
//                       onChange={handleFileChange}
//                       accept="image/*"
//                       className="hidden"
//                     />
//                   </div>
//                   <div className="col-span-1">
//                     <label
//                       className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       👤 Full Name
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                           : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       placeholder="Enter full name"
//                       required
//                     />
//                   </div>
//                   <div className="col-span-1">
//                     <label
//                       className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       📧 Email Address
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                           : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       placeholder="Enter email address"
//                       required
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
//                     <div>
//                       <label
//                         className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                           darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                       >
//                         🏷️ Role
//                       </label>
//                       <select
//                         name="role"
//                         value={formData.role}
//                         onChange={handleChange}
//                         className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                           darkMode
//                             ? "bg-gray-800/50 border-gray-600/50 text-white"
//                             : "bg-white/80 border-gray-300/50 text-gray-900"
//                         } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                         required
//                       >
//                         <option value="employee">👨‍💼 Employee</option>
//                         <option
//                           value="manager"
//                           disabled={canAdmin ? false : true}
//                         >
//                           👥 HR Manager
//                         </option>
//                         <option
//                           value="admin"
//                           disabled={canAdmin ? false : true}
//                         >
//                           ⚡ Administrator
//                         </option>

//                         {/* {canAdmin && (
                        
                        
//                         )} */}
//                       </select>
//                     </div>

//                     <div>
//                       <label
//                         className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                           darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                       >
//                         🏢 Department
//                       </label>
//                       <input
//                         type="text"
//                         name="department"
//                         value={formData.department}
//                         onChange={handleChange}
//                         className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                           darkMode
//                             ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                             : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                         } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                         placeholder="Enter department"
//                         required
//                       />
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
//                     <div>
//                       <label
//                         className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                           darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                       >
//                         📱 Phone
//                       </label>
//                       <input
//                         type="text"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                           darkMode
//                             ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                             : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                         } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                         placeholder="Enter phone number"
//                         required
//                       />
//                     </div>

//                     <div>
//                       <label
//                         className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                           darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                       >
//                         🎂 Birthday
//                       </label>
//                       <input
//                         type="date"
//                         name="birthday"
//                         value={formData.birthday}
//                         onChange={handleChange}
//                         className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                           darkMode
//                             ? "bg-gray-800/50 border-gray-600/50 text-white"
//                             : "bg-white/80 border-gray-300/50 text-gray-900"
//                         } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <label
//                       className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                         darkMode ? "text-gray-300" : "text-gray-700"
//                       }`}
//                     >
//                       📊 Status
//                     </label>
//                     <select
//                       name="status"
//                       value={formData.status}
//                       onChange={handleChange}
//                       className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                         darkMode
//                           ? "bg-gray-800/50 border-gray-600/50 text-white"
//                           : "bg-white/80 border-gray-300/50 text-gray-900"
//                       } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                     >
//                       <option value="active">✅ Active</option>
//                       <option value="inactive">❌ Inactive</option>
//                       <option value="on_leave">🌴 On Leave</option>
//                     </select>
//                   </div>
//                   {!employee && (
//                     <div className="col-span-1">
//                       <label
//                         className={`block text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2 ${
//                           darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                       >
//                         🔑 Password
//                       </label>
//                       <input
//                         type="password"
//                         name="password"
//                         value={formData.password}
//                         onChange={handleChange}
//                         className={`w-full px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl border text-xs sm:text-sm md:text-base ${
//                           darkMode
//                             ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
//                             : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
//                         } backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
//                         placeholder="Enter password"
//                         required={!employee}
//                       />
//                     </div>
//                   )}



//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 pt-3 sm:pt-4 md:pt-6">
//                   <motion.button
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.98 }}
//                     type="submit"
//                     className="flex-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm md:text-base hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 flex items-center justify-center space-x-1 sm:space-x-2"
//                   >
//                     <span>{employee ? "💾 Update" : "➕ Add Employee"}</span>
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.98 }}
//                     type="button"
//                     onClick={onClose}
//                     className={`flex-1 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm md:text-base transition-all duration-300 ${
//                       darkMode
//                         ? "bg-gray-700 text-white hover:bg-gray-600"
//                         : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                     }`}
//                   >
//                     ❌ Cancel
//                   </motion.button>
//                 </div>
//               </form>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default EmployeeModal;



import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  XMarkIcon,
  UserPlusIcon,
  PencilIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import {
  uploadProfilePicture,
  updateEmployeeAPI,
  createEmployeeAPI,
  resetError,
} from "../../store/slices/employeeSlice";
import { toast } from "react-toastify";

const EmployeeModal = ({ isOpen, onClose, employee }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { darkMode } = useSelector((state) => state.theme);
  const { loading, uploadLoading, error } = useSelector(
    (state) => state.employees
  );
  
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    phone: "",
    department: "",
    birthday: "",
    status: "active",
    profilePic: "",
  });
  
  const [previewImage, setPreviewImage] = useState("");
  const fileInputRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const canAdmin = user?.role === "admin";

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Initialize form data
  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        role: employee.role,
        phone: employee.phone,
        department: employee.department || "",
        birthday: employee.birthday || "",
        status: employee.status || "active",
        profilePic: employee.profilePic || "",
        password: "",
      });
      setPreviewImage(employee.profilePic || "");
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "employee",
        phone: "",
        department: "",
        birthday: "",
        status: "active",
        profilePic: "",
      });
      setPreviewImage("");
    }
    dispatch(resetError());
  }, [employee, isOpen, dispatch]);

  // Handle file upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file
    if (!file.type.match("image.*")) {
      toast.error("Please select an image file (JPEG, PNG)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => setPreviewImage(reader.result);
    reader.readAsDataURL(file);

    // For existing employees, upload immediately
    if (employee?._id) {
      dispatch(uploadProfilePicture({ userId: employee._id, file }));
    } else {
      // For new employees, store the file to upload with the form
      setFormData(prev => ({ ...prev, profilePic: file }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.role || !formData.department) {
      toast.error("All fields are required");
      return;
    }
    
    if (!employee && !formData.password) {
      toast.error("Password is required");
      return;
    }

    try {
      const dataToSend = {
        ...formData,
        ...(!employee && { password: formData.password }),
      };

      // Remove password if empty for updates
      if (employee && !formData.password) {
        delete dataToSend.password;
      }

      // Remove file object if it exists (handled separately)
      if (dataToSend.profilePic instanceof File) {
        delete dataToSend.profilePic;
      }

      if (employee) {
        await dispatch(updateEmployeeAPI({
          id: employee._id,
          data: dataToSend
        })).unwrap();
      } else {
        await dispatch(createEmployeeAPI(dataToSend)).unwrap();
      }

      onClose();
    } catch (error) {
      console.error("Error saving employee:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`relative ${
              darkMode
                ? "bg-gradient-to-br from-gray-900/95 to-slate-900/95 border-gray-700/50"
                : "bg-gradient-to-br from-white/95 to-emerald-50/95 border-emerald-200/50"
            } rounded-xl sm:rounded-2xl p-4 sm:p-6 w-full max-w-md mx-2 sm:mx-4 shadow-2xl border backdrop-blur-xl overflow-y-auto`}
            style={{
              maxHeight: "90vh",
              margin: isMobile ? "0.5rem" : "1rem",
            }}
          >
            {/* Decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5"></div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-emerald-400/10 to-teal-600/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              {/* Header */}
              <div className="flex justify-between items-center mb-4 sm:mb-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl sm:rounded-2xl shadow-lg">
                    {employee ? (
                      <PencilIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    ) : (
                      <UserPlusIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    )}
                  </div>
                  <div>
                    <h2 className={`text-lg sm:text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {employee ? "✏️ Edit Employee" : "➕ Add Employee"}
                    </h2>
                    <p className={`text-xs sm:text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                      {employee ? "Update employee information" : "Add new team member"}
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 sm:p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
                >
                  <XMarkIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300" />
                </motion.button>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-3 p-2 sm:p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg text-xs sm:text-sm">
                  {error.message || "An error occurred"}
                </div>
              )}

              {/* Profile Picture Upload */}
              <div className="flex flex-col items-center mb-4 sm:mb-6">
                <div 
                  className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 ${
                    darkMode ? "border-gray-600" : "border-gray-300"
                  } overflow-hidden cursor-pointer`}
                  onClick={() => fileInputRef.current.click()}
                >
                  {previewImage ? (
                    <img 
                      src={previewImage} 
                      alt="Profile preview" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}>
                      <UserIcon className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" />
                    </div>
                  )}
                  {(uploadLoading || loading) && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-white"></div>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className={`mt-2 text-xs sm:text-sm border border-emerald-600 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl hover:bg-emerald-600/10 ${
                    darkMode ? "text-emerald-400" : "text-emerald-600"
                  } font-medium`}
                  disabled={uploadLoading || loading}
                >
                  {formData.profilePic ? "Change photo" : "Upload photo"}
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {/* Full Name */}
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      👤 Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                        darkMode
                          ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
                          : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
                      } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                      placeholder="Enter full name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      📧 Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                        darkMode
                          ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
                          : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
                      } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                      placeholder="Enter email address"
                      required
                    />
                  </div>

                  {/* Role and Department */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        🏷️ Role
                      </label>
                      <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                          darkMode
                            ? "bg-gray-800/50 border-gray-600/50 text-white"
                            : "bg-white/80 border-gray-300/50 text-gray-900"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                        required
                      >
                        <option value="employee">👨‍💼 Employee</option>
                        <option value="manager" disabled={!canAdmin}>👥 Manager</option>
                        <option value="admin" disabled={!canAdmin}>⚡ Admin</option>
                      </select>
                    </div>

                    <div>
                      <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        🏢 Department
                      </label>
                      <input
                        type="text"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                          darkMode
                            ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
                            : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                        placeholder="Enter department"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone and Birthday */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        📱 Phone
                      </label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                          darkMode
                            ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
                            : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                        placeholder="Enter phone number"
                        required
                      />
                    </div>

                    <div>
                      <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        🎂 Birthday
                      </label>
                      <input
                        type="date"
                        name="birthday"
                        value={formData.birthday}
                        onChange={handleChange}
                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                          darkMode
                            ? "bg-gray-800/50 border-gray-600/50 text-white"
                            : "bg-white/80 border-gray-300/50 text-gray-900"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                      />
                    </div>
                  </div>

                  {/* Status */}
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      📊 Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                        darkMode
                          ? "bg-gray-800/50 border-gray-600/50 text-white"
                          : "bg-white/80 border-gray-300/50 text-gray-900"
                      } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                    >
                      <option value="active">✅ Active</option>
                      <option value="inactive">❌ Inactive</option>
                      <option value="on_leave">🌴 On Leave</option>
                    </select>
                  </div>

                  {/* Password (only for new employees) */}
                  {!employee && (
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        🔑 Password
                      </label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm ${
                          darkMode
                            ? "bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400"
                            : "bg-white/80 border-gray-300/50 text-gray-900 placeholder-gray-500"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300`}
                        placeholder="Enter password"
                        required
                      />
                    </div>
                  )}
                </div>

                {/* Form Actions */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-3 sm:pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-2 sm:py-3 rounded-lg font-medium text-sm hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 flex items-center justify-center gap-2"
                    disabled={loading || uploadLoading}
                  >
                    {loading ? (
                      <span>Processing...</span>
                    ) : (
                      <span>{employee ? "💾 Update" : "➕ Add Employee"}</span>
                    )}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={onClose}
                    className={`flex-1 py-2 sm:py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                      darkMode
                        ? "bg-gray-700 text-white hover:bg-gray-600"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    ❌ Cancel
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EmployeeModal;