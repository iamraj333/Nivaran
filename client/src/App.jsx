import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/mainPages/Home";
import Login from "./pages/mainPages/Login";
import Register from "./pages/mainPages/Register";
import { ToastContainer } from 'react-toastify'
import UserDashboard from "./pages/users/UserDashboard";
import TicketCreate from "./pages/users/TicketCreate";
import AdminLogin from "./pages/admin/AdminLogin";
import UserProtectedRoute from "./context/UserProtectedRoute";
import AdminProtectedRoute from "./context/AdminProtectedRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminTickets from "./pages/admin/AdminTickets";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>

          {/* NORMAL ROUTES */}
          <Route path="/" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>

          {/* USER ROUTES */}
          <Route element={<UserProtectedRoute/>}>
            <Route path="/user/dashboard" element={<UserDashboard />}></Route>
            <Route path="/ticket/create" element={<TicketCreate />}></Route>
          </Route>

          {/* ADMIN ROUTES */}
          <Route path="/admin/login" element={<AdminLogin />}></Route>
          <Route element={<AdminProtectedRoute/>}>
            <Route path="/admin/dashboard" element={<AdminDashboard />}></Route>
            <Route path="/admin/tickets" element={<AdminTickets />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} closeOnClick pauseOnHover />
    </>
  )
}

export default App
