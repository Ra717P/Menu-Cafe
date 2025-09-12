import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const Navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phone) {
      alert("❌ Mohon lengkapi nama dan nomor HP");
      return;
    }

    const orderId = `order-${Date.now()}`;

    try {
      const res = await fetch("/api/createInvoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          grossAmount: total,
          customerName: name,
          customerPhone: phone,
          cart,
        }),
      });

      const data = await res.json();
      if (data.success) {
        clearCart();
        window.location.href = data.invoice_url; // redirect ke pembayaran
      } else {
        alert("❌ Gagal membuat invoice");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error koneksi ke server");
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex flex-col">
      <Navbar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-gray-800">
          Checkout
        </h1>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600">Keranjang masih kosong</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="max-w-lg mx-auto bg-white shadow-md rounded-xl p-6 flex flex-col gap-4"
          >
            {/* Daftar item */}
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.quantity} x Rp {item.price.toLocaleString()}
                    </p>
                  </div>
                  <p className="font-semibold text-gray-800">
                    Rp {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center border-t pt-3">
              <p className="text-lg font-bold">Total</p>
              <p className="text-lg font-bold text-[#d4a373]">
                Rp {total.toLocaleString()}
              </p>
            </div>

            {/* Form Input */}
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Nama Lengkap"
                className="border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-[#d4a373] outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="Nomor HP"
                className="border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-[#d4a373] outline-none"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {/* Tombol Bayar */}
            <button
              type="submit"
              className="bg-[#d4a373] text-white py-3 rounded-md font-medium text-lg hover:bg-[#c6975e] transition"
            >
              Bayar Sekarang
            </button>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
