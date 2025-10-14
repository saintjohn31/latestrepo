import React, { useState } from 'react';
import { User, Lock, Shield } from 'lucide-react';
import InputField from './InputField';
import Button from './Button';
import Alert from './Alert';
import Checkbox from './Checkbox';

const LoginForm = ({ onSubmit, title, subtitle }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!username.trim()) {
      newErrors.username = 'Username is required';
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    setAlert(null);
    
    if (validateForm()) {
      setLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        // Replace this with actual authentication logic
        if (username === 'demo' && password === 'demo123') {
          setAlert({ type: 'success', message: '🎉 Login successful! Redirecting...' });
          onSubmit({ username, password, rememberMe });
        } else {
          setAlert({ type: 'error', message: 'Invalid credentials. Please try again.' });
        }
        setLoading(false);
      }, 1500);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && username && password && !loading) {
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-md animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 backdrop-blur-sm bg-opacity-95">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-4 shadow-lg">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {title}
          </h2>
          <p className="text-gray-500 text-sm">{subtitle}</p>
        </div>
        
        {alert && <Alert message={alert.message} type={alert.type} />}
        
        <div onKeyPress={handleKeyPress}>
          <InputField
            label="Username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (errors.username) setErrors({ ...errors, username: '' });
            }}
            icon={User}
            error={errors.username}
          />
          
          <InputField
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors({ ...errors, password: '' });
            }}
            icon={Lock}
            error={errors.password}
            showPasswordToggle={true}
          />
          
          <div className="flex items-center justify-between mb-6">
            <Checkbox 
              label="Remember me" 
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
              Forgot password?
            </button>
          </div>
          
          <Button 
            text="Sign In" 
            onClick={handleSubmit}
            disabled={!username || !password}
            loading={loading}
          />
        </div>
        
        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <button className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;