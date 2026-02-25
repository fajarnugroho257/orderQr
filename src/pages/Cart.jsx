import BottomNav from "../components/BottomNav";
import Categories from "../components/Categories";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";
import CartList from "../components/CartList";
import { useNavigate, useLocation } from "react-router-dom";

export default function Cart() {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const { search } = useLocation();

  const handleBayar = () => {
    navigate(`/checkout/${search}`);
    console.log(cartItems);
  };
  return (
    <div className="mx-auto min-h-screen max-w-md bg-white relative flex flex-col">
      <Header />

      <main className="flex-1 px-6 pb-28 pt-4 overflow-y-auto scrollbar-hide">
        {/* Lokasi & Search */}
        <div className="mb-6">
          <div className="mt-4 relative">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Search for food..."
              className="w-full rounded-2xl bg-gray-100 py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-200"
            />
          </div>
        </div>
        <Categories />
        <CartList />
        <div
          onClick={handleBayar}
          className="bg-orange-500 text-white text-center py-3 rounded-sm cursor-pointer"
        >
          Lanjut Pembayaran
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
