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

      <main className="flex-1 px-4 sm:px-8 md:px-12 py-12">
        {/* Judul */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 text-gray-800">
          Menu Kami
        </h1>

        {/* Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 sm:px-6 py-2 rounded-lg font-medium transition ${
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
        <div className="max-w-7xl mx-auto grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center">
          {filteredItems.map((item) => (
            <div key={item.id} className="flex justify-center">
              <MenuCard {...item} />
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
