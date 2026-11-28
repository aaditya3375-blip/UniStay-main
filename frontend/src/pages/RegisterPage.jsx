import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'student',
    college: 'J.C. Bose UST, YMCA',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await register(formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field) => (e) => {
    setFormData((current) => ({ ...current, [field]: e.target.value }));
  };

  const inputClass =
    'mt-1 w-full border border-slate-300 px-3 py-2 text-sm focus:border-blue-700 focus:outline-none';
  const labelClass = 'block text-sm font-medium text-slate-700';

  return (
    <main className="max-w-md mx-auto px-4 py-10">
      <div className="border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-semibold text-slate-900">Create an account</h1>
        <p className="mt-1 text-sm text-slate-600">Enter your details to sign up.</p>

        {error && (
          <p role="alert" className="mt-4 border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <fieldset>
            <legend className={labelClass}>Account type</legend>
            <div className="mt-2 flex flex-wrap gap-5 text-sm text-slate-700">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={formData.role === 'student'}
                  onChange={updateField('role')}
                />
                Student
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="owner"
                  checked={formData.role === 'owner'}
                  onChange={updateField('role')}
                />
                PG owner
              </label>
            </div>
          </fieldset>

          <div>
            <label htmlFor="register-name" className={labelClass}>Full name</label>
            <input
              id="register-name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              onChange={updateField('name')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="register-email" className={labelClass}>Email address</label>
            <input
              id="register-email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={updateField('email')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="register-phone" className={labelClass}>Phone number</label>
            <input
              id="register-phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={updateField('phone')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="register-college" className={labelClass}>College / department</label>
            <input
              id="register-college"
              type="text"
              value={formData.college}
              onChange={updateField('college')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="register-password" className={labelClass}>Password (minimum 6 characters)</label>
            <input
              id="register-password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={formData.password}
              onChange={updateField('password')}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-blue-700 bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-700 underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
