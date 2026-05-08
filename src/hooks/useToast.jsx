import { useState, useCallback } from 'react';

export const useToast = () => {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const ToastComponent = () => {
    if (!toast) return null;

    const bgClass = toast.type === 'success' ? 'bg-green-500' : 'bg-red-500';

    return (
      <div className="fixed bottom-4 right-4 z-50 animate-fade-in-up">
        <div className={`${bgClass} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3`}>
          <span>{toast.message}</span>
        </div>
      </div>
    );
  };

  return { showToast, ToastComponent };
};
