import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#fdfbf7] font-sans">
      {/* Tengah */}
      <div className="flex flex-col items-center justify-center flex-1 text-center">
        <p className="text-[#d4a373] text-2xl font-semibold mb-6">Welcome to</p>
        <h1 className="text-6xl font-dancing text-gray-800">Sisi Kopi</h1>
      </div>

      {/* Bawah */}
      <div className="w-full flex justify-between items-center px-10 mb-10">
        <div className="text-left">
          <p className="text-gray-800 text-2xl font-medium">Choose your menu</p>
          <p className="text-gray-800 text-2xl font-medium">Slide in now !</p>
        </div>

        <Link to="/menu">
          <button className="w-16 h-16 bg-[#e0b882] rounded-full flex items-center justify-center hover:bg-[#d4a373] transition">
            <ChevronRight className="w-8 h-8 text-white" />
          </button>
        </Link>
      </div>
    </div>
  );
}
