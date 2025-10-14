import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const InputField = ({ 
  label, 
  type, 
  placeholder, 
  value, 
  onChange, 
  icon: Icon,
  error,
  showPasswordToggle 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const inputType = showPasswordToggle && showPassword ? 'text' : type;

  return (
    <div className="mb-6 group">
      <label className={`block text-sm font-semibold mb-2 transition-colors ${
        isFocused ? 'text-blue-600' : 'text-gray-700'
      }`}>
        {label}
      </label>
      <div className="relative">
        <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
          isFocused ? 'text-blue-600' : 'text-gray-400'
        }`}>
          <Icon className="h-5 w-5" />
        </div>
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 ${
            error 
              ? 'border-red-400 bg-red-50 focus:border-red-500 focus:bg-white shadow-sm' 
              : isFocused
              ? 'border-blue-500 bg-white shadow-lg shadow-blue-100 scale-[1.02]'
              : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-white'
          }`}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>
      {error && (
        <div className="mt-2 text-sm text-red-600 flex items-center animate-shake">
          <AlertCircle className="h-4 w-4 mr-1.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default InputField;