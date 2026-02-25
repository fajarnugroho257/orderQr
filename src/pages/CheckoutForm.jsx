import { useState } from "react";
import InputField from "../components/InputField";
import BottomPaymentBar from "../components/BottomPaymentBar";
import Categories from "../components/Categories";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import PaymentMethod from "../components/PaymentMethod";
import QRISPayment from "../components/QRISPayment";

const CheckoutForm = () => {
  const { cartItems } = useCart();
  const [paymentType, setPaymentType] = useState("online");
  const [isAgreed, setIsAgreed] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    ponsel: "",
    email: "",
    meja: "18",
  });

  const navigate = useNavigate();

  const { search } = useLocation();

  const handleBack = () => {
    navigate(`/cart/${search}`);
  };

  const calculateItemPrice = (item) => {
    // console.log(item.resAddon);
    let addonTotal = 0;
    if (item.resAddon) {
      addonTotal = item.resAddon.harga;
    }
    // (Harga Dasar + Total Addon) * Jumlah
    return (parseInt(item.price) + addonTotal) * item.quantity;
  };

  const ttlTagihan = cartItems.reduce(
    (acc, item) => acc + calculateItemPrice(item),
    0,
  );

  return (
    <div className="mx-auto min-h-screen max-w-md bg-white relative flex flex-col">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md flex items-center justify-between px-6 py-4">
        <div className="cursor-pointer" onClick={handleBack}>
          <i className="fa fa-arrow-left text-xl"></i>
        </div>
        <h2 className="text-2xl font-bold">Nusantara Resto</h2>
        <div className="h-10 w-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
          US
        </div>
      </header>

      <main className="flex-1 px-6 pb-28 pt-4 overflow-y-auto scrollbar-hide">
        <Categories />
        <div className="p-4 space-y-6">
          <h2 className="text-lg font-bold text-gray-800">Informasi Pemesan</h2>

          <InputField
            label="Nama Lengkap"
            placeholder="Nama Lengkap"
            icon="user"
            required
            value={formData.nama}
            onChange={(val) => setFormData({ ...formData, nama: val })}
          />

          <InputField
            label="Nomor Ponsel (untuk info promo)"
            placeholder="Nomor Ponsel"
            icon="phone"
            value={formData.ponsel}
            onChange={(val) => setFormData({ ...formData, ponsel: val })}
          />

          <InputField
            label="Kirim struk ke email"
            placeholder="Email"
            icon="mail"
            value={formData.email}
            onChange={(val) => setFormData({ ...formData, email: val })}
          />

          <InputField
            label="Nomor Meja"
            placeholder="18"
            icon="table"
            required
            value={formData.meja}
            onChange={(val) => setFormData({ ...formData, meja: val })}
          />
        </div>
        {/* Komponen Baru */}
        <PaymentMethod selected={paymentType} onSelect={setPaymentType} />

        {paymentType === "online" && (
          <QRISPayment
            agreed={isAgreed}
            onToggleAgree={() => setIsAgreed(!isAgreed)}
          />
        )}
      </main>

      <BottomPaymentBar total={ttlTagihan} />
    </div>
  );
};

export default CheckoutForm;
