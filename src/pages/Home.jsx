import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import BottomNav from "../components/BottomNav";
import Categories from "../components/Categories";

export default function Home() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    // Simulasi Fetch Data (Ganti URL dengan API aslimu nanti)
    // Kita pakai JSONPlaceholder tapi anggap saja ini data makanan
    axios
      .get("https://jsonplaceholder.typicode.com/posts?_limit=6")
      .then((res) => {
        const mappedData = res.data.map((item) => ({
          id: item.id,
          title: item.title.substring(0, 15),
          price: 30000,
          rating: 4.8,
          addon: [
            {
              id: 101,
              nama: "Tambah Telur",
              harga: 5000,
            },
            {
              id: 102,
              nama: "Extra Ayam",
              harga: 8000,
            },
            {
              id: 103,
              nama: "Pedas Level 3",
              harga: 0,
            },
          ],
          image:
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300",
        }));
        setFoods(mappedData);
      });
  }, []);

  return (
    <div className="mx-auto min-h-screen max-w-md bg-white relative flex flex-col">
      <Header />

      <main className="flex-1 px-6 pb-28 pt-4 overflow-y-auto scrollbar-hide">
        {/* Lokasi & Search */}
        <div className="mb-6">
          {/* <p className="text-gray-400 text-xs">Delivery To</p>
          <h2 className="font-bold flex items-center gap-1">
            Jakarta City{" "}
            <i className="fa-solid fa-chevron-down text-[10px] text-orange-500"></i>
          </h2> */}
          <div className="mt-4 relative">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Search for food..."
              className="w-full rounded-2xl bg-gray-100 py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-200"
            />
          </div>
        </div>

        {/* Categories */}
        <Categories />

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4">
          {foods.map((food) => (
            <ProductCard key={food.id} {...food} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
