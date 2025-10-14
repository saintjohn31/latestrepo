import React from 'react';
import { CheckCircle } from 'lucide-react';

const Checkbox = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div className={`w-5 h-5 border-2 rounded transition-all duration-200 ${
          checked 
            ? 'bg-blue-600 border-blue-600' 
            : 'border-gray-300 group-hover:border-blue-400'
        }`}>
          {checked && (
            <CheckCircle className="w-full h-full text-white" strokeWidth={3} />
          )}
        </div>
      </div>
      <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">{label}</span>
    </label>
  );
};

export default Checkbox;