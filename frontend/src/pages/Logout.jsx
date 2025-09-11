import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LogoutPage() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const handleLogout = async () => {
      try {
        // Clear context + localStorage
        logout();

        // ✅ Redirect to login instead of dashboard
        navigate("/home");
      } catch (error) {
        console.error("Logout failed:", error);
        logout();
        navigate("/login");
      }
    };

    handleLogout();
  }, [logout, navigate]);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <p className="text-lg font-semibold">Logging you out...</p>
    </div>
  );
}
