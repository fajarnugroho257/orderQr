import { useCart } from "../context/CartContext";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { icon: "fa-house", active: true },
  { icon: "fa-cart-shopping", active: false },
  { icon: "fa-user", active: false },
];

export default function BottomNav() {
  const { totalItems } = useCart();

  const navigate = useNavigate();
  const { search } = useLocation();

  const goTo = (page) => {
    // Gabungkan path tujuan dengan search params yang ada
    navigate(`/${page}/${search}`);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none">
      {/* {navItems.map((item, idx) => (
        <button
          key={idx}
          className={`
            w-10 h-10 flex items-center justify-center rounded-2xl transition-all duration-300
            ${
              item.active
                ? "bg-orange-50 text-orange-500"
                : "bg-gray-50 text-gray-300 hover:bg-gray-100"
            }
          `}
        >
          <i className={`fa-solid ${item.icon} text-xl`}></i>
        </button>
      ))} */}
      <div className="w-full max-w-md bg-white px-8 py-5 flex justify-between items-center rounded-t-[35px] shadow-[0_-10px_30px_rgba(0,0,0,0.08)] pointer-events-auto">
        <button
          onClick={() => goTo("")}
          className="w-14 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center"
        >
          <i className="fa-solid fa-house text-xl"></i>
        </button>
        <button
          onClick={() => goTo("cart")}
          className="relative w-14 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center"
        >
          <i className="fa-solid fa-cart-shopping text-xl"></i>
          <div className="absolute -top-2 -right-2 text-xs bg-red-500 text-white rounded-full w-6 h-6 flex justify-center items-center">
            {totalItems}
          </div>
        </button>
        <button className="w-14 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center">
          <i className="fa-solid fa-magnifying-glass text-xl"></i>
        </button>
        <button className="w-14 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center">
          <i className="fa-solid fa-user text-xl"></i>
        </button>
      </div>
    </nav>
  );
}

{
  /* <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none">
<div className="w-full max-w-md bg-white px-8 py-5 flex justify-between items-center rounded-t-[35px] shadow-[0_-10px_30px_rgba(0,0,0,0.08)] pointer-events-auto">
    <button className="w-14 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center">
    <i className="fa-solid fa-house text-xl"></i>
    </button>

    <button className="w-14 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center">
    <i className="fa-solid fa-cart-shopping text-xl"></i>
    </button>

    <button className="w-14 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center">
    <i className="fa-solid fa-magnifying-glass text-xl"></i>
    </button>

    <button className="w-14 h-12 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center">
    <i className="fa-solid fa-user text-xl"></i>
    </button>
</div>
</div> */
}
