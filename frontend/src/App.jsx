import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import Home from "./pages/Home"
// import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
           <Route path="/logout" element={<Logout />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* <Route path="/index" element={<Index/>} /> */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}
