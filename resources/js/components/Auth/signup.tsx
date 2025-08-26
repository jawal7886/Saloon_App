import React, { useState } from 'react';

const SignupModal = ({ isOpen, onClose, onSubmit, onShowLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  function getCsrfToken() {
    const meta = document.querySelector('meta[name="csrf-token"]');
    return meta ? meta.getAttribute('content') || '' : '';
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Name + Email only signup
      const response = await fetch('/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': getCsrfToken(),
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (response.ok) {
        // Registration successful
        onSubmit({ name, email });
        setName('');
        setEmail('');
      } else {
        // Registration failed
        setError(data.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md relative">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl font-bold focus:outline-none"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center text-[#8B4513]">Sign Up</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={isLoading}
          />
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
          <button
            type="submit"
            className="bg-[#D4AF37] text-[#2F2F2F] font-bold py-2 rounded hover:bg-[#B8860B] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Sign Up with Email'}
          </button>
        </form>

        <div className="mt-4 grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={() => { window.location.href = '/auth/redirect/google'; }}
            className="w-full border border-gray-300 rounded px-4 py-2 hover:bg-gray-50 flex items-center justify-center gap-2"
          >
            <img src="https://www.google.com/favicon.ico" alt="g" className="w-4 h-4" />
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => { window.location.href = '/auth/redirect/facebook'; }}
            className="w-full border border-gray-300 rounded px-4 py-2 hover:bg-gray-50 flex items-center justify-center gap-2"
          >
            <img src="https://www.facebook.com/favicon.ico" alt="f" className="w-4 h-4" />
            Continue with Facebook
          </button>
        </div>
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <button
            type="button"
            className="text-[#8B4513] font-semibold hover:underline focus:outline-none"
            onClick={() => {
              onClose && onClose();
              onShowLogin && onShowLogin();
            }}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;
