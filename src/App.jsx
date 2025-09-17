import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import MenuPage from "./pages/MenuPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccess from "./pages/OrderSuccess";
import OrderFailed from "./pages/OrderFailed";
import OrderPending from "./pages/OrderPending";
import CartPage from "./pages/CartPage"; // ✅ Tambahkan import ini

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/ordersuccess" element={<OrderSuccess />} />
        <Route path="/orderfailed" element={<OrderFailed />} />
        <Route path="/orderpending" element={<OrderPending />} />
        <Route path="/cart" element={<CartPage />} /> {/* ✅ sudah fix */}
      </Routes>
    </Router>
  );
}

export default App;
