const QRISPayment = ({ agreed, onToggleAgree }) => {
  return (
    <div className="p-4 bg-white border-t border-gray-100 pb-10">
      <h3 className="text-sm font-bold text-gray-800 mb-3">
        Selesaikan Pembayaran
      </h3>

      <div className="p-4 border border-gray-100 rounded-2xl bg-gray-50/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              {/* Icon QRIS */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-800"
              >
                <path
                  d="M3 3H9V9H3V3ZM5 5V7H7V5H5ZM15 3H21V9H15V3ZM17 5V7H19V5H17ZM3 15H9V21H3V15ZM5 17V19H7V17H5ZM15 15H17V17H15V15ZM17 17H19V19H17V17ZM19 19H21V21H19V19ZM19 15H21V17H19V15ZM15 19H17V21H15V19ZM17 19V21H19V19H17Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="font-bold text-gray-800">QRIS</span>
          </div>

          {/* Radio Button orange */}
          <div className="w-5 h-5 rounded-full border-2 border-orange-500 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
          </div>
        </div>

        {/* Checkbox Persetujuan */}
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative flex items-center">
            <input
              type="checkbox"
              checked={agreed}
              onChange={onToggleAgree}
              className="peer hidden"
            />
            <div className="w-5 h-5 border-2 border-gray-300 rounded-md peer-checked:bg-orange-500 peer-checked:border-orange-500 transition-all flex items-center justify-center">
              <span className="text-white text-[10px] opacity-0 peer-checked:opacity-100">
                ✓
              </span>
            </div>
          </div>
          <p className="text-[11px] leading-snug text-gray-600">
            Saya setuju dengan{" "}
            <span className="font-bold text-gray-800 underline">
              Syarat & Ketentuan
            </span>{" "}
            and{" "}
            <span className="font-bold text-gray-800 underline">
              Kebijakan Privasi
            </span>
            .
          </p>
        </label>
      </div>
    </div>
  );
};

export default QRISPayment;
