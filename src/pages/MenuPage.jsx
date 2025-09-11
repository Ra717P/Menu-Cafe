import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MenuCard from "../components/MenuCard";
import { menuItems } from "../data/menu";

export default function MenuPage() {
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Signature",
    "Espresso Based",
    "Tea",
    "Flavour",
    "Mojito Mint",
    "Milk Based",
    "Etc",
  ];

  const filteredItems =
    category === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex flex-col">
      <Navbar />

      <main className="flex-1 px-6 py-12">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Menu Kami
        </h1>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-lg font-medium transition ${
                category === cat
                  ? "bg-[#e0b882] text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Menu */}
        <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center justify-items-center">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} {...item} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
