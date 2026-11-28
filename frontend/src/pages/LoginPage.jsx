import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (role) => {
    if (role === 'student') {
      setEmail('student@unistay.com');
      setPassword('password123');
    } else {
      setEmail('owner@unistay.com');
      setPassword('password123');
    }
  };

  return (
    <main className="max-w-md mx-auto px-4 py-10">
      <div className="border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-semibold text-slate-900">Log in</h1>
        <p className="mt-1 text-sm text-slate-600">Sign in to your UniStay account.</p>

        {error && (
          <p role="alert" className="mt-4 border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-slate-300 px-3 py-2 text-sm focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-slate-300 px-3 py-2 text-sm focus:border-blue-700 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-blue-700 bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Log in'}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-200 pt-4">
          <p className="text-sm font-medium text-slate-700">Demo accounts</p>
          <div className="mt-2 flex flex-wrap gap-3 text-sm">
            <button
              type="button"
              onClick={() => handleQuickLogin('student')}
              className="text-blue-700 underline"
            >
              Fill student login
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('owner')}
              className="text-blue-700 underline"
            >
              Fill owner login
            </button>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-blue-700 underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
