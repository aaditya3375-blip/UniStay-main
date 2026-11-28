import React from 'react';
import { Link } from 'react-router-dom';

export default function ListingCard({ listing }) {
  const primaryImage =
    listing.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80';

  const formatRent = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <article className="bg-white border border-slate-200 flex flex-col h-full">
      <Link to={`/listings/${listing._id}`} className="block h-48 bg-slate-100 overflow-hidden">
        <img
          src={primaryImage}
          alt={listing.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        <p className="text-xs text-slate-600">
          {listing.accommodationType}
          {listing.foodIncluded ? ' · Food included' : ''}
        </p>
        <Link to={`/listings/${listing._id}`} className="mt-1">
          <h3 className="font-semibold text-slate-900">{listing.title}</h3>
        </Link>
        <p className="text-sm text-slate-600 mt-1">
          {listing.sector}, Faridabad · Near {listing.nearestMetro} Metro
        </p>
        <p className="text-sm text-slate-600 mt-2 line-clamp-2">
          {listing.description}
        </p>

        <div className="text-xs text-slate-600 mt-3">
          {listing.occupancy} room · {listing.distanceFromYMCA} km from YMCA
          {listing.rating > 0 && ` · ${listing.rating} rating (${listing.numReviews})`}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200 flex items-end justify-between gap-3">
          <div>
            <p className="font-semibold text-slate-900">{formatRent(listing.rent)}</p>
            <p className="text-xs text-slate-600">per month</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {listing.contactNumber && (
              <a href={`tel:${listing.contactNumber}`} className="text-slate-700 underline">
                Call
              </a>
            )}
            <Link to={`/listings/${listing._id}`} className="text-blue-700 underline">
              View details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
