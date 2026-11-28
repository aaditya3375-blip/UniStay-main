import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  const navLinkClass = (path) =>
    `text-sm ${
      location.pathname === path
        ? 'font-semibold text-slate-900'
        : 'text-slate-600 hover:text-slate-900'
    }`;

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-16">
          <Link to="/" className="text-lg font-semibold text-slate-900">
            UniStay
            <span className="block text-xs font-normal text-slate-600">YMCA Faridabad</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
            <Link to="/" className={navLinkClass('/')}>Explore stays</Link>
            <Link to="/about-ymca" className={navLinkClass('/about-ymca')}>Campus guide</Link>
            <Link to="/create-listing" className={navLinkClass('/create-listing')}>Post a stay</Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  aria-expanded={userDropdownOpen}
                  className="text-sm text-slate-700 hover:text-slate-900"
                >
                  {user?.name?.split(' ')[0] || 'Account'}
                </button>
                {userDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 border border-slate-200 bg-white py-1 z-50">
                    <p className="px-3 py-2 text-xs text-slate-500">
                      Signed in as {user?.name}
                    </p>
                    <Link
                      to="/my-listings"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      My listings
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="text-sm text-slate-700 hover:text-slate-900">
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="border border-slate-800 px-3 py-1.5 text-sm text-slate-900 hover:bg-slate-50"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav aria-label="Mobile navigation" className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-3">
          <Link to="/" onClick={closeMobileMenu} className="block py-1 text-sm text-slate-700">
            Explore stays
          </Link>
          <Link to="/about-ymca" onClick={closeMobileMenu} className="block py-1 text-sm text-slate-700">
            Campus guide
          </Link>
          <Link to="/create-listing" onClick={closeMobileMenu} className="block py-1 text-sm text-slate-700">
            Post a stay
          </Link>

          <div className="border-t border-slate-200 pt-3">
            {isAuthenticated ? (
              <div className="space-y-2">
                <p className="text-sm text-slate-600">{user?.name}</p>
                <Link
                  to="/my-listings"
                  onClick={closeMobileMenu}
                  className="block py-1 text-sm text-slate-700"
                >
                  My listings
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="block py-1 text-sm text-slate-700"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="flex gap-4">
                <Link to="/login" onClick={closeMobileMenu} className="text-sm text-slate-700">
                  Log in
                </Link>
                <Link to="/register" onClick={closeMobileMenu} className="text-sm text-slate-700">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
