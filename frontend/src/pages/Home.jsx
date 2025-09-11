import { Link } from "react-router-dom";
import { HomeIcon, ArrowRightOnRectangleIcon, UserPlusIcon, ArrowLeftOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-200 to-blue-300">
      {/* Header */}

      <div className="flex items-center space-x-2 mb-8">
        {/* <HomeIcon className="h-8 w-8 text-gray-700" /> */}
        <h1 className="text-3xl font-bold text-gray-800">Welcome to MyApp</h1>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col gap-4 w-60">
        <Link
          to="/login"
          className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          <ArrowLeftOnRectangleIcon className="h-5 w-5" />
          <span>Login</span>
        </Link>

        <Link
          to="/register"
          className="flex items-center justify-center gap-2 bg-green-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-green-700 transition"
        >
          <UserPlusIcon className="h-5 w-5" />
          <span>Register</span>
        </Link>

        {/* <Link
          to="/logout"
          className="flex items-center justify-center gap-2 bg-red-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-red-700 transition"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
          <span>Logout</span>
        </Link> */}
      </div>
    </div>
  );
}
