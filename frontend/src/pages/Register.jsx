import { useState } from "react";
import { API } from "../api/api";
import { useNavigate, Link } from "react-router-dom";
import PasswordInput from "../components/PasswordInput";

import { UserPlusIcon } from "@heroicons/react/24/outline";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ user: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    console.log(form)
    e.preventDefault();
    try {
      await API.post("/register", form);
      navigate("/login");
    } catch (err) {
      console.log(err);

      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
        <div className="flex items-center justify-center mb-4">
          <UserPlusIcon className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
        {error && <p className="text-red-500">{error}</p>}
        <input name="user" type="text" placeholder="Name" className="w-full p-2 border rounded mb-3" onChange={handleChange} required />
        <input name=
        "email" type="email" placeholder="Email" className="w-full p-2 border rounded mb-3" onChange={handleChange} required />
        
           <PasswordInput
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {/* <input name="password" type="password" placeholder="Password" className="w-full p-2 border rounded mb-3" onChange={handleChange} required /> */}
        <button className="w-full bg-blue-500 text-white mt-2 p-2 rounded hover:bg-blue-600">Register</button>
           <p className="mt-6 text-center text-sm">Already  have an account? &nbsp;
                    <Link to="/login" className="text-blue-500">Sign In</Link> 
                 </p>
        
      </form>
    </div>
  );
}
