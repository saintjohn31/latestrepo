import React from 'react';
import { ArrowRight } from 'lucide-react';

const Button = ({ text, onClick, disabled, loading }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
        disabled || loading
          ? 'bg-gray-300 cursor-not-allowed' 
          : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
      }`}
    >
      <span>{loading ? 'Signing In...' : text}</span>
      {!loading && <ArrowRight className="h-5 w-5" />}
    </button>
  );
};

export default Button;