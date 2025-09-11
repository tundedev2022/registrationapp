
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { HomeIcon, ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";
import { useContext } from "react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);


  console.log({ user })
  return (
    <nav className="bg-green-900 text-white p-4 flex justify-between items-center">
      <div className=" gap-2 px">
        <button className="px-9 py-3 bg-gray-950 rounded hover:bg-blue-950 pointer-none " ><Link className="text-amber-50 text-sm font-bold" to="#" onClick={logout}>Logout</Link> </button>
      </div>
      <div className=" font-bold flex text-4xl font-mono">MyApp</div>

      <ul>


        {!user && (
          <>
            <li><Link to='/register'></Link></li>
            <li><Link to='/login'></Link></li>
          </>

        )}


      </ul>
    </nav>
  );
}
