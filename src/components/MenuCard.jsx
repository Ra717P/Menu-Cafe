import { useCart } from "../context/CartContext";

export default function MenuCard({ id, name, price, image, category }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-xs h-[360px] flex flex-col justify-between text-center hover:shadow-xl hover:scale-105 transition duration-300">
      {/* Bagian atas */}
      <div className="flex-1 flex flex-col items-center">
        <img
          src={image}
          alt={name}
          className="rounded-xl mb-4 w-28 h-28 object-cover"
        />
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
        <p className="text-sm text-gray-500">{category}</p>
        <p className="text-base font-medium text-gray-700 mt-2">{price}</p>
      </div>

      {/* Tombol rata bawah */}
      <button
        onClick={() => addToCart({ id, name, price, image, category })}
        className="mt-auto px-5 py-2 bg-[#e0b882] text-white rounded-lg hover:bg-[#d4a373] transition"
      >
        Tambah ke Keranjang
      </button>
    </div>
  );
}
