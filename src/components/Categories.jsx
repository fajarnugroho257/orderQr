export default function Categories() {
  return (
    <div className="mb-8">
      <h3 className="font-bold mb-4">Find By Category</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {["Salad", "Pizza", "Burger", "Sushi"].map((cat) => (
          <div
            key={cat}
            className="min-w-20 bg-orange-500 text-white p-4 rounded-2xl text-center shadow-lg shadow-orange-100"
          >
            <i className="fa-solid fa-leaf text-xl mb-1"></i>
            <p className="text-[10px] font-bold">{cat}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
