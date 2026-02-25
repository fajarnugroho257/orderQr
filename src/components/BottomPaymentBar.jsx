const BottomPaymentBar = ({ total }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-3xl">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <button className="flex items-center gap-1 text-xs text-gray-500 font-medium">
            Total Pembayaran <span className="text-[10px]">▲</span>
          </button>
          <span className="text-xl font-bold text-gray-900">
            Rp{total.toLocaleString("id-ID")}
          </span>
        </div>

        <div className="flex-1 text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-pink-200">
          Bayar
        </div>
      </div>
    </div>
  );
};

export default BottomPaymentBar;
