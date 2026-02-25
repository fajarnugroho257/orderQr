import React, { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // 1. Ambil data dari LocalStorage saat pertama kali load
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("nusantara_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isValid, setIsValid] = useState(null); // null = loading, true = ok, false = error
  const [sessionData, setSessionData] = useState({
    restaurant: null,
    tableNumber: null,
  });

  // 2. Simpan ke LocalStorage setiap kali ada perubahan pada cartItems
  useEffect(() => {
    localStorage.setItem("nusantara_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const validateSession = async () => {
      // 1. Ambil Params dari URL
      const params = new URLSearchParams(window.location.search);
      const restId = params.get("restaurant");
      const tableNo = params.get("tableNumber");

      if (!restId || !tableNo) {
        setIsValid(false);
        return;
      }

      try {
        // 2. Cek ke Backend (Simulasi Fetch)
        // const response = await fetch(`api/validate?rest=${restId}&table=${tableNo}`);
        // const data = await response.json();

        // Simulasi logic backend:
        const isExist = restId === "1" && tableNo === "1"; // Contoh data valid

        if (isExist) {
          setSessionData({ restaurant: restId, tableNumber: tableNo });
          setIsValid(true);
        } else {
          setIsValid(false);
        }
      } catch (error) {
        setIsValid(false);
      }
    };

    validateSession();
  }, []);

  // 3. Fungsi untuk menambah makanan ke keranjang
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // // Cek apakah produk sudah ada di keranjang?
      // const isItemInCart = prevItems.find((item) => item.id === product.id);

      // if (isItemInCart) {
      //   // Jika sudah ada, tambahkan jumlahnya (quantity)
      //   return prevItems.map((item) =>
      //     item.id === product.id
      //       ? { ...item, quantity: item.quantity + 1 }
      //       : item,
      //   );
      // }
      // // Jika belum ada, masukkan sebagai item baru dengan quantity 1
      // return [...prevItems, { ...product, quantity: 1 }];

      // 1. Cari apakah item dengan ID yang sama DAN addon yang sama sudah ada di keranjang
      const existingItem = prevItems.find(
        (item) => item.id === product.id && item.resAddon === product.resAddon,
      );

      if (existingItem) {
        // 2. Jika ID & Addon SAMA -> Tambah Quantity saja
        return prevItems.map((item) =>
          item.id === product.id && item.resAddon === product.resAddon
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      // 3. Jika ID sama tapi Addon BEDA (atau item baru) -> Buat baris baru di list
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // 4. Hitung total item untuk angka di badge Navbar
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const updateQuantity = (id, resAddon, amount) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        // Cek ID dan Addon secara bersamaan
        item.id === id && item.resAddon === resAddon
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item,
      ),
    );
  };

  const removeFromCart = (id, resAddon) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.id === id && item.resAddon === resAddon),
      ),
    );
  };

  return (
    <CartContext.Provider
      value={{
        isValid,
        sessionData,
        cartItems,
        updateQuantity,
        removeFromCart,
        addToCart,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
