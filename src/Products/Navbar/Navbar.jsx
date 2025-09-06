import { NavLink } from "react-router-dom"

function Navbar() {
  const activeClass = ({ isActive }) =>
    isActive
      ? "font-bold text-blue-600 border-b-4 border-blue-400 px-4 py-1 transition-all duration-200"
      : "text-gray-700 hover:text-blue-500 px-4 py-1 transition-all duration-200";

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white/90 shadow-lg backdrop-blur z-50 border-b border-blue-100 flex justify-center items-center gap-10">
      <NavLink to="/" end className={activeClass}>
        Home
      </NavLink>
      <NavLink to="/products" className={activeClass}>
        Products
      </NavLink>
      <NavLink to="/add" className={activeClass}>
        Add Products
      </NavLink>
    </nav>
  );
}

export default Navbar
