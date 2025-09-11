import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MenuCard from "../components/MenuCard";
import { menuItems } from "../data/menu";

export default function MenuPage() {
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // tampilkan 8 menu per halaman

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

  // Filter menu
  const filteredItems =
    category === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  // Hitung pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  // Ganti halaman
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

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
              onClick={() => {
                setCategory(cat);
                setCurrentPage(1); // reset ke halaman 1
              }}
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
          {currentItems.map((item) => (
            <div key={item.id} className="flex justify-center">
              <MenuCard {...item} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-10 gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => paginate(i + 1)}
              className={`px-4 py-2 rounded-lg font-medium ${
                currentPage === i + 1
                  ? "bg-[#e0b882] text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
