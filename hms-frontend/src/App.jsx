import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard.jsx";
import Doctors from "./pages/Doctors";
import MyAppointments from "./pages/MyAppointments";
import ProtectedRoute from "./components/ProtectedRoute";
import MyPrescriptions from "./pages/MyPrescriptions";
import DoctorAppointments from "./pages/DoctorAppointments";
import AdminDashboard from "./pages/AdminDashboard";
import CreateDoctor from "./pages/CreateDoctor";
import Signup from "./pages/Signup";
function App() {
 return (
  <BrowserRouter>
    <Routes>
    <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["PATIENT"]}>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctors"
        element={
          <ProtectedRoute allowedRoles={["PATIENT"]}>
            <Doctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/appointments"
        element={
          <ProtectedRoute allowedRoles={["PATIENT"]}>
            <MyAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/prescriptions"
        element={
          <ProtectedRoute allowedRoles={["PATIENT"]}>
            <MyPrescriptions />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor/appointments"
        element={
          <ProtectedRoute allowedRoles={["DOCTOR"]}>
            <DoctorAppointments />
          </ProtectedRoute>
        }
      />
    <Route
  path="/admin"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/create-doctor"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <CreateDoctor />
    </ProtectedRoute>
  }
/>
    </Routes>
  </BrowserRouter>
);
}

export default App;