import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";

export default function ProductCard({
  id,
  title,
  price,
  rating,
  image,
  addon,
}) {
  const { addToCart } = useCart();
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [selectedAddon, setSelectedAddon] = useState([]);
  const [note, setNote] = useState("");

  const handleTambah = () => {
    console.log(addon);
    if (addon.length >= 1) {
      // munculkan tampilan seperti modal dari bawah dan ada pilihan yang harus dipilih contoh ice / hot
      setShowBottomSheet(true); // Munculkan pilihan jika ada addon
    } else {
      const resAddon = {};
      addToCart({ id, title, price, image, resAddon, note });
    }
  };

  const konfirmasiAddon = () => {
    // Cek apakah objek memiliki kunci (properti)
    const isAddonEmpty = Object.keys(selectedAddon).length === 0;
    if (isAddonEmpty) {
      return alert("Pilih salah satu dulu ya!");
    }
    //
    addToCart({ id, title, price, image, resAddon: selectedAddon, note });
    setShowBottomSheet(false);
    setSelectedAddon(""); // Reset pilihan
  };

  return (
    <div className="bg-white rounded-xl p-2 shadow-sm border border-gray-50">
      <img
        src={image}
        alt={title}
        className="w-full h-28 object-cover rounded-xl mb-2"
      />
      <h4 className="text-xs font-bold truncate">{title}</h4>
      <div className="flex justify-between items-center mt-2">
        <span className="text-orange-500 text-[10px] font-bold">
          ⭐ {rating}
        </span>
        <span className="text-xs font-bold">Rp. {price}</span>
      </div>
      <div
        onClick={() => handleTambah(id)}
        className="text-xs bg-orange-500 hover:bg-orange-300 cursor-pointer text-white w-full text-center mt-2 mx-auto p-1 rounded-sm"
      >
        <i className="fa fa-plus"></i> Tambah
      </div>
      {/* --- UI BOTTOM SHEET --- */}
      {showBottomSheet && (
        <div className="fixed inset-0 z-50 flex items-end">
          {/* Backdrop (Latar Gelap) */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowBottomSheet(false)}
          />

          {/* Konten Sheet (Muncul dari Bawah) */}
          <div className="relative w-full bg-white rounded-t-3xl p-6 animate-slide-up">
            <h3 className="text-lg font-bold mb-4 text-center">
              Pilih Varian {title}
            </h3>

            <div className="flex flex-col gap-3 mb-6">
              {addon.map((opt) => (
                // console.log(opt)
                <label
                  key={opt.id}
                  className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer ${
                    selectedAddon === opt.id
                      ? "border-orange-500 bg-orange-50"
                      : "border-gray-200"
                  }`}
                >
                  <span className="font-medium text-gray-700">
                    {opt.nama}{" "}
                    <span className="text-xs text-orange-500 italic">
                      Rp. {opt.harga}
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="variant"
                    className="accent-orange-500 w-5 h-5"
                    onChange={() =>
                      setSelectedAddon({
                        id: opt.id,
                        nama: opt.nama,
                        harga: opt.harga,
                      })
                    }
                  />
                </label>
              ))}
              <textarea
                className="p-3 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-gray-300"
                placeholder="Masukkan Catatan"
                name="note"
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              ></textarea>
            </div>
            <div
              onClick={konfirmasiAddon}
              className="cursor-pointer w-full bg-orange-500 text-white text-center py-3 rounded-lg font-bold"
            >
              Tambahkan ke Keranjang
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
