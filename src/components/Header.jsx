export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md flex items-center justify-between px-6 py-4">
      <button className="cursor-pointer">
        <i className="fa-solid fa-bars text-xl"></i>
      </button>
      <h2 className="text-2xl font-bold">Nusantara Resto</h2>
      <div className="h-10 w-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
        US
      </div>
    </header>
  );
}
