import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen bg-[#fdfbf7] flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Pesanan Berhasil!
        </h1>
        <p className="text-gray-700 mb-6">
          Terima kasih sudah memesan di{" "}
          <span className="font-dancing">Sisi Kopi</span>. Silakan cek email
          atau WhatsApp untuk detail pembayaran.
        </p>
        <Link
          to="/menu"
          className="bg-[#d4a373] text-white px-6 py-2 rounded-md hover:bg-[#c6975e] transition"
        >
          Kembali ke Menu
        </Link>
      </main>

      <Footer />
    </div>
  );
}
