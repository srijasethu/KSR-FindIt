import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useItems } from '../../context/ItemContext';

const ToastContainer = () => {
  const { toasts, removeToast } = useItems();

  if (!toasts || toasts.length === 0) return null;

  return (
    <aside aria-label="Notifications" className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success' || !toast.type;
        const isError = toast.type === 'error';
        const isWarning = toast.type === 'warning';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl shadow-premium-lg border flex items-center justify-between gap-3 animate-slideUp text-xs font-semibold ${
              isSuccess
                ? 'bg-[#FFFCF7] border-[#8DBF9E] text-[#263330]'
                : isError
                ? 'bg-[#FDF5F2] border-[#E6B19A] text-[#263330]'
                : 'bg-[#FFF8EC] border-[#E7B86A] text-[#263330]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-[#5F9688] flex-shrink-0" />}
              {isError && <AlertTriangle className="w-5 h-5 text-[#E6B19A] flex-shrink-0" />}
              {isWarning && <Info className="w-5 h-5 text-[#C9A76B] flex-shrink-0" />}
              <span>{toast.message}</span>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-[#69736F] hover:text-[#263330] rounded-lg hover:bg-black/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </aside>
  );
};

export default ToastContainer;
