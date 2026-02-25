const PaymentMethod = ({ selected, onSelect }) => {
  const methods = [
    { id: "online", label: "Pembayaran Online", icon: "💳" },
    { id: "kasir", label: "Bayar di Kasir", icon: "🏪" },
  ];

  return (
    <div className="p-4 bg-white border-t border-gray-100">
      <h3 className="text-sm font-bold text-gray-800 mb-3">
        Metode Pembayaran
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => onSelect(m.id)}
            className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
              selected === m.id
                ? "border-pink-500 bg-pink-50/50 ring-1 ring-pink-500"
                : "border-gray-200 bg-white text-gray-600"
            }`}
          >
            <span className="text-xl">{m.icon}</span>
            <span className="text-xs font-bold leading-tight text-left">
              {m.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethod;
