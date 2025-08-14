import { useState, useContext } from "react";
import { API } from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", pwd: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    console.log(form);
    e.preventDefault();
    try {
      const { data } = await API.post("/auth", form);
      login(data.user, data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
        <div className="flex items-center justify-center mb-4">
          <ArrowRightOnRectangleIcon className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        {error && <p className="text-red-500">{error}</p>}
        <input name="email" type="email" placeholder="Email" className="w-full p-2 border rounded mb-3" onChange={handleChange} required />
        <input name="pwd" type="password" placeholder="Password" className="w-full p-2 border rounded mb-3" onChange={handleChange} required />
        <button className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600">Login</button>
      </form>
    </div>
  );
}
