import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="bg-gray-100 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-dancing text-gray-800 hover:text-[#d4a373] transition"
        >
          Sisi Kopi
        </Link>

        {/* Menu */}
        <div className="flex gap-6 items-center text-gray-700 font-medium">
          <Link to="/" className="hover:text-[#d4a373] transition">
            Home
          </Link>
          <Link to="/menu" className="hover:text-[#d4a373] transition">
            Menu
          </Link>
          <Link to="/about" className="hover:text-[#d4a373] transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-[#d4a373] transition">
            Contact
          </Link>
          {/* Cart */}
          <Link
            to="/cart"
            className="relative bg-[#e0b882] text-white px-4 py-2 rounded-lg hover:bg-[#d4a373] transition"
          >
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
