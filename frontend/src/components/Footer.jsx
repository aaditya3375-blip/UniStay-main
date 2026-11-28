import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold">UniStay</p>
            <p className="mt-1 text-sm text-slate-300">
              Student accommodation near YMCA Faridabad.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <Link to="/" className="hover:text-white underline">Explore stays</Link>
            <Link to="/about-ymca" className="hover:text-white underline">Campus guide</Link>
            <Link to="/create-listing" className="hover:text-white underline">Post a stay</Link>
          </nav>
        </div>
        <p className="mt-5 border-t border-slate-700 pt-4 text-xs text-slate-400">
          © {new Date().getFullYear()} UniStay Faridabad
        </p>
      </div>
    </footer>
  );
}
