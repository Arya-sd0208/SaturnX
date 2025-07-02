import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  UsersIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import {
  getAllEmployees,
  deleteEmployeeAPI,
  addEmployee,
} from "../../store/slices/employeeSlice";
import EmployeeModal from "../Modals/EmployeeModal";
import { toast } from "react-toastify";

const EmployeeList = () => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { employees } = useSelector((state) => state.employees);
  const { user } = useSelector((state) => state.auth);
  const { darkMode } = useSelector((state) => state.theme);


  console.log(employees);
  
  const canManageEmployees = user?.role === "admin" || user?.role === "manager";

  useEffect(() => {
    dispatch(getAllEmployees());
  }, [dispatch]);

  // const filteredEmployees = employees?.filter((emp) =>
  //   [emp?.name, emp?.email, emp?.department].some((field) =>
  //     field?.toLowerCase().includes(searchTerm.toLowerCase())
  //   )
  // );

  const filteredEmployees = Array.isArray(employees)
  ? employees.filter((emp) =>
      [emp?.name, emp?.email, emp?.department].some((field) =>
        field?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
  : [];

  const handleEditEmployee = (emp) => {
    setEditingEmployee(emp);
    setShowModal(true);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      dispatch(deleteEmployeeAPI(id));
    }
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowModal(true);
  };

  const getBadgeClass = (type, value) => {
    const map = {
      role: {
        admin: "from-purple-500 to-pink-500",
        Manager: "from-blue-500 to-cyan-500",
        default: "from-emerald-500 to-teal-500",
      },
      status: {
        active: "from-green-500 to-emerald-500",
        default: "from-red-500 to-pink-500",
      },
    };

    const gradient =
      (map[type] && map[type][value]) ||
      map[type]?.default ||
      "from-gray-400 to-gray-600";

    return `bg-gradient-to-r ${gradient} text-white`;
  };

  const renderBadges = (role, status) => (
    <div className="flex gap-2 mt-2">
      <span
        className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${getBadgeClass("role", role)}`}
      >
        {role}
      </span>
      <span
        className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${getBadgeClass("status", status)}`}
      >
        {status}
      </span>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5"
      >
        <div>
          <h1
            className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}
          >
            👥 Employee Management
          </h1>
          <p
            className={`text-base ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Manage your team members and their information
          </p>
        </div>
        {canManageEmployees && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleAddEmployee}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold text-base hover:shadow-lg transition-all duration-300 shadow-md hover:shadow-emerald-500/30 flex items-center space-x-2 w-full sm:w-auto justify-center"
          >
            <PlusIcon className="w-5 h-5" />
            Add Employee
          </motion.button>
        )}
      </motion.div>

      {/* Search Bar */}
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search by name, email or department"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
          } focus:ring-2 focus:ring-blue-500 focus:outline-none`}
        />
      </div>

      {/* Mobile View */}
      <div className="block lg:hidden space-y-4">
        {filteredEmployees.map((emp, i) => (
          <motion.div
            key={emp._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`p-5 rounded-xl border shadow ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex gap-4">
              <img
                src={emp.profilePic || "/placeholder.svg"}
                alt={emp.name}
                className="w-14 h-14 rounded-xl border-2 border-white/20 shadow"
              />
              <div className="flex-1">
                <h3
                  className={`text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}
                >
                  {emp.name}
                </h3>
                <p
                  className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}
                >
                  {emp.email} | {emp.department}
                </p>
                {renderBadges(emp.role, emp.status)}
              </div>
            </div>
            {canManageEmployees && (
              <div className="flex space-x-3 mt-4 pt-4 border-t border-gray-700/30">
                <button
                  onClick={() => handleEditEmployee(emp)}
                  className="flex-1 py-2 bg-blue-500 rounded-lg text-white text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteEmployee(emp._id)}
                  className="flex-1 py-2 bg-red-500 rounded-lg text-white text-sm"
                >
                  Delete
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {showModal && (
        <EmployeeModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSave={(newEmployee) => {
            if (editingEmployee) {
              dispatch(updateEmployee(newEmployee));
            } else {
              dispatch(addEmployee(newEmployee));
            }
            toast.success(
              `Employee ${editingEmployee ? "updated" : "added"} successfully!`
            );
          }}
          employee={editingEmployee}
        />
      )}
    </div>
  );
};

export default EmployeeList;
