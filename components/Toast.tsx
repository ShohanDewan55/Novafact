import React, { useEffect } from 'react';

interface ToastProps {
    message: string;
    onDismiss: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 font-semibold px-6 py-3 rounded-full shadow-lg z-50 animate-fade-in-out">
      {message}
    </div>
  );
};

export default Toast;