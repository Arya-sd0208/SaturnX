import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Provider, useSelector, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import { AnimatePresence } from "framer-motion";

import store from "./store/store";
import Login from "./components/Auth/Login";
import Dashboard from "./components/Dashboard/Dashboard";
import BirthdayModal from "./components/Modals/BirthdayModal";
import { checkBirthdays } from "./store/slices/employeeSlice";
import Users from "./components/Users/users.json";
import QRScanner from "./components/Attendance/QRScanner";  // <-- import QRScanner

import "react-toastify/dist/ReactToastify.css";
import "./App.css";

// ProtectedRoute component inside App.jsx for simplicity
const ProtectedRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function AppContent() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { showBirthdayModal } = useSelector((state) => state.employees);

  useEffect(() => {
    if (user) {
      dispatch(checkBirthdays());
    }
  }, [user, dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* New Protected Route for QR Scanner */}
          <Route
            path="/qrscanner"
            element={
              <ProtectedRoute>
                <QRScanner />
              </ProtectedRoute>
            }
          />

          {/* Default redirect to dashboard if logged in or login if not */}
          <Route
            path="/"
            element={<Navigate to={user ? "/dashboard" : "/login"} replace />}
          />
          <Route path="/users" element={<Users />} />

          {/* Catch all unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      {showBirthdayModal && <BirthdayModal />}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        className="mt-16 mr-2 sm:mr-4"
        toastClassName="rounded-xl shadow-2xl"
      />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppContent />
      </Router>
    </Provider>
  );
}

export default App;
