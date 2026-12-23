import React from 'react';

interface LoadingSpinnerProps {
  text: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ text }) => {
  return (
    <div className="flex flex-col justify-center items-center p-10">
      <div className="flex items-center space-x-2">
          <style>
              {`
                  @keyframes pulse-dot {
                      0%, 100% { opacity: 1; transform: scale(1); }
                      50% { opacity: 0.5; transform: scale(0.9); }
                  }
                  .dot-1 { animation: pulse-dot 1.4s infinite ease-in-out; animation-delay: 0s; }
                  .dot-2 { animation: pulse-dot 1.4s infinite ease-in-out; animation-delay: 0.2s; }
                  .dot-3 { animation: pulse-dot 1.4s infinite ease-in-out; animation-delay: 0.4s; }
              `}
          </style>
          <svg className="h-10 w-10 text-blue-500" viewBox="0 0 120 30" fill="currentColor">
              <circle className="dot-1" cx="15" cy="15" r="15" />
              <circle className="dot-2" cx="60" cy="15" r="15" />
              <circle className="dot-3" cx="105" cy="15" r="15" />
          </svg>
      </div>
       <p className="mt-4 text-slate-600 dark:text-slate-300 text-lg">{text}</p>
    </div>
  );
};

export default LoadingSpinner;