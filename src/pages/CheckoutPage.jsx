import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Keranjang masih kosong ☕
        </h1>
      </div>
    );
  }

  const total = cart.reduce(
    (sum, item) =>
      sum + parseInt(item.price.replace(/\D/g, "")) * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulasi sukses
    clearCart();
    navigate("/success"); // ✅ redirect ke halaman sukses
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] p-4 sm:p-6 md:p-10 flex justify-center">
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-lg shadow-md w-full max-w-lg">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">Checkout</h1>

        {/* Ringkasan Pesanan */}
        <ul className="mb-6">
          {cart.map((item, index) => (
            <li
              key={index}
              className="flex justify-between py-2 border-b text-sm sm:text-base"
            >
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>{item.price}</span>
            </li>
          ))}
        </ul>

        <p className="text-lg font-semibold mb-6">
          Total: Rp {total.toLocaleString()}
        </p>

        {/* Form Customer */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm sm:text-base">Nama</label>
            <input
              type="text"
              className="w-full border rounded px-3 py-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm sm:text-base">No. HP</label>
            <input
              type="tel"
              className="w-full border rounded px-3 py-2"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#e0b882] text-white py-2 rounded-lg hover:bg-[#d4a373] transition"
          >
            Bayar Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}
