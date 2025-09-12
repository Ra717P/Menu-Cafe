import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Pesanan Berhasil
        </h1>
        <p className="text-gray-700 mb-6">
          Terima kasih! Pesananmu sudah dicatat. Silakan tunggu konfirmasi dari
          barista kami ☕
        </p>
        <Link
          to="/menu"
          className="bg-[#e0b882] text-white px-6 py-2 rounded-lg hover:bg-[#d4a373] transition"
        >
          Kembali ke Menu
        </Link>
      </div>
    </div>
  );
}
