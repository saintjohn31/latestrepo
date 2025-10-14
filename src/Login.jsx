import React from 'react';
import LoginForm from './components/LoginForm';

const Login = () => {
  const handleLogin = (credentials) => {
    console.log('Login successful:', credentials);
    // Add your authentication logic here
    // e.g., API call, state management, navigation, etc.
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>
      
      <LoginForm 
        title="Welcome Back" 
        subtitle="Sign in to continue to your account"
        onSubmit={handleLogin}
      />
    </div>
  );
};

export default Login;