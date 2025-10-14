import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const Alert = ({ message, type, onClose }) => {
  const styles = {
    success: 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300 text-green-800',
    error: 'bg-gradient-to-r from-red-50 to-rose-50 border-red-300 text-red-800'
  };

  const Icon = type === 'success' ? CheckCircle : AlertCircle;

  return (
    <div className={`p-4 mb-6 border-2 rounded-xl flex items-center shadow-md animate-slideDown ${styles[type]}`}>
      <Icon className="h-5 w-5 mr-3 flex-shrink-0" />
      <span className="text-sm font-medium flex-grow">{message}</span>
    </div>
  );
};

export default Alert;