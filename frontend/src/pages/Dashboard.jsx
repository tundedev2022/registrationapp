import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "../api/userApi";
import { UserCircleIcon } from "@heroicons/react/24/outline";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { logout } = useContext(AuthContext);

  const { data: user, isLoading, isError, error } = useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading user...</p>
      </div>
    );
  }

  if (isError) {
    // If token expired or not valid, log out the user
    if (error.response?.status === 401) {
      logout();
    }
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500">Error: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg p-6 rounded-lg w-full max-w-md text-center">
        <UserCircleIcon className="h-12 w-12 mx-auto text-blue-600" />
        <h1 className="text-3xl font-bold mb-4">Welcome, {user?.name}</h1>
        <p className="text-gray-600">Email: {user?.email}</p>
        <button
          onClick={logout}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
