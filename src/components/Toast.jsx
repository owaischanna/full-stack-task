import { Check, AlertCircle, X } from 'lucide-react';
import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  const Icon = type === 'success' ? Check : AlertCircle;

  return (
    <div className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 px-5 py-3 rounded-lg ${bgColor} text-white shadow-lg animate-fade-in-up`}>
      <Icon size={20} />
      <span className="font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 hover:bg-white hover:bg-opacity-20 rounded p-1 transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
}
