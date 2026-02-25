import { useCart } from "../context/CartContext";

const CartList = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  if (cartItems.length === 0) {
    return <div className="p-4 text-center">Keranjang masih kosong</div>;
  }
  const calculateItemPrice = (item) => {
    // console.log(item.resAddon);
    let addonTotal = 0;

    // 1. Hitung addon tipe 'single'
    if (item.resAddon) {
      // Object.values(item.resAddon).forEach((val) => {
      //   console.log(val);
      //   if (Array.isArray(val)) {
      //     // 2. Hitung addon tipe 'multiple' (Array)
      //     val.forEach((addon) => {
      //       addonTotal += addon.harga || 0;
      //     });
      //     console.log(val);
      //   } else if (val && typeof val === "object") {
      //     addonTotal += val.harga || 0;
      //   }
      // });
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
    // <div className="p-4 bg-white rounded-t-3xl shadow-lg">
    <div className="">
      <h2 className="text-xl font-bold mb-4">Pesanan Kamu</h2>
      <span>Rp {ttlTagihan.toLocaleString("id-ID")}</span>
      {cartItems.map((item, key) => (
        <div
          key={`${key}${item.id}${item.resAddon}`}
          className="flex items-center justify-between mb-4 border-b pb-2"
        >
          {/* Info Produk */}
          <div className="flex items-center gap-3">
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h4 className="font-semibold text-sm">{item.title}</h4>
              <p className="text-orange-500 font-bold text-xs">
                Rp {item.price}
                <br />
                Addon : {item.resAddon.nama} {item.resAddon.harga}
              </p>
              <p>{calculateItemPrice(item)}</p>
            </div>
          </div>

          {/* Kontrol Qty */}
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                item.quantity > 1
                  ? updateQuantity(item.id, item.resAddon, -1)
                  : removeFromCart(item.id, item.resAddon)
              }
              className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full font-bold"
            >
              -
            </button>
            <span className="font-semibold">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.resAddon, 1)}
              className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded-full font-bold"
            >
              +
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartList;
