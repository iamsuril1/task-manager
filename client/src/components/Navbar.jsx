import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-lg">Task Manager</Link>
        <div className="space-x-4">
          {!user ? (
            <>
              <Link className="text-sm px-3 py-1 rounded hover:bg-gray-100" to="/login">Login</Link>
              <Link className="text-sm px-3 py-1 rounded bg-black text-white" to="/register">Register</Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                Hello, <span className="font-medium">{user.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="text-sm px-3 py-1 rounded bg-gray-900 text-white"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
