import React from 'react';
import { X, AlertTriangle, CheckCircle2, Trash2, ShieldCheck, Check } from 'lucide-react';

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger', // danger, success, info
  icon: Icon,
}) => {
  if (!isOpen) return null;

  const isDanger = type === 'danger';
  const isSuccess = type === 'success';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263330]/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFCF7] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-premium-lg border border-[#E7E0D5] relative space-y-5 text-[#263330]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#69736F] hover:text-[#263330] rounded-full hover:bg-[#F3EEE5] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
              isDanger
                ? 'bg-[#F9E4DD] text-[#E6B19A]'
                : isSuccess
                ? 'bg-[#DDEBE5] text-[#315E55]'
                : 'bg-[#FFF8EC] text-[#8C6219]'
            }`}
          >
            {Icon ? (
              <Icon className="w-6 h-6" />
            ) : isDanger ? (
              <Trash2 className="w-6 h-6" />
            ) : (
              <CheckCircle2 className="w-6 h-6" />
            )}
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#263330] leading-tight">{title}</h3>
            <p className="text-xs text-[#69736F] mt-1 leading-relaxed">{message}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E7E0D5]">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#263330] text-xs font-bold rounded-full transition"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-6 py-2.5 text-white text-xs font-bold rounded-full shadow-sm transition flex items-center gap-1.5 ${
              isDanger
                ? 'bg-[#D9534F] hover:bg-[#C9302C]'
                : isSuccess
                ? 'bg-[#5F9688] hover:bg-[#315E55]'
                : 'bg-[#263330] hover:bg-[#384A46]'
            }`}
          >
            {isSuccess && <Check className="w-3.5 h-3.5" />}
            {isDanger && <Trash2 className="w-3.5 h-3.5" />}
            <span>{confirmText}</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ConfirmModal;
