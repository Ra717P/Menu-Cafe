import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Keranjang masih kosong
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
    alert("Pesanan berhasil dikonfirmasi ✅");
    clearCart();
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] p-4 sm:p-6 md:p-10 flex justify-center">
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-lg shadow-md w-full max-w-lg">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">Checkout</h1>

        {/* Ringkasan pesanan */}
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

        {/* Form customer */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm sm:text-base">Nama</label>
            <input
              type="text"
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm sm:text-base">
              No. HP / WhatsApp
            </label>
            <input
              type="tel"
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm sm:text-base">Catatan</label>
            <textarea className="w-full border rounded px-3 py-2" rows="3" />
          </div>
          <button
            type="submit"
            className="w-full bg-[#e0b882] text-white py-2 rounded-lg hover:bg-[#d4a373] transition"
          >
            Konfirmasi Pesanan
          </button>
        </form>
      </div>
    </div>
  );
}
