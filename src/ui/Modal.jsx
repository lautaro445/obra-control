import { X } from "lucide-react";

/**
 * Modal component - reusable modal wrapper
 */
export const Modal = ({ isOpen, onClose, title, children, maxWidth = "max-w-lg" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center p-4">
      <div
        className={`bg-zinc-950 border border-zinc-800 rounded-2xl w-full ${maxWidth} max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex justify-between items-center p-5 border-b border-zinc-800 sticky top-0 bg-zinc-950">
          <h3 className="font-black text-white">{title}</h3>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};