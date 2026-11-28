import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';
import SearchFilterBar from '../components/SearchFilterBar';
import ListingCard from '../components/ListingCard';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    accommodationType: searchParams.get('type') || 'All',
    genderPreference: searchParams.get('gender') || 'All',
    maxRent: searchParams.get('maxRent') || '',
    maxDistance: searchParams.get('maxDistance') || 'All',
    occupancy: 'All',
    sector: 'All',
    foodIncluded: false,
    amenities: [],
    sort: 'distance-asc',
  });

  const fetchListings = async (retryCount = 0) => {
    try {
      setLoading(true);
      setError('');
      
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.accommodationType !== 'All') params.accommodationType = filters.accommodationType;
      if (filters.genderPreference !== 'All') params.genderPreference = filters.genderPreference;
      if (filters.maxRent) params.maxRent = filters.maxRent;
      if (filters.maxDistance !== 'All') params.maxDistance = filters.maxDistance;
      if (filters.occupancy !== 'All') params.occupancy = filters.occupancy;
      if (filters.foodIncluded) params.foodIncluded = true;
      if (filters.amenities.length > 0) params.amenities = filters.amenities.join(',');
      if (filters.sort) params.sort = filters.sort;

      const res = await api.get('/listings', { params });
      if (res.data.success) {
        setListings(res.data.listings);
        setError('');
        setLoading(false);
      }
    } catch (err) {
      console.error('Failed to load listings:', err);
      // Auto-retry up to 3 times with 1.5s delay during backend cold-start
      if (retryCount < 3) {
        setTimeout(() => {
          fetchListings(retryCount + 1);
        }, 1500);
      } else {
        setError('Unable to fetch accommodations. Please ensure the backend is running.');
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchListings();
  }, [filters.accommodationType, filters.sort]);

  return (
    <div className="space-y-8 pb-10">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              Student accommodation near YMCA Faridabad
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Browse rooms, PGs and flats. Compare rent, location and amenities.
            </p>
          </div>
          <div className="max-w-4xl">
            <SearchFilterBar
              filters={filters}
              setFilters={setFilters}
              onSearch={fetchListings}
            />
          </div>
        </div>
      </section>

      {/* Main Content Listings Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Available stays</h2>
            <p className="text-sm text-slate-600 mt-0.5">{listings.length} results</p>
          </div>

          {filters.accommodationType !== 'All' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 self-start sm:self-auto">
              Filtering by: {filters.accommodationType}
            </span>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-8 text-sm text-slate-600">
            Loading stays...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="py-6 border-y border-red-200 my-6">
            <p className="text-red-700 mb-2">{error}</p>
            <button
              onClick={fetchListings}
              className="px-3 py-1 border border-red-700 text-sm text-red-700"
            >
              Retry
            </button>
          </div>
        )}

        {/* Listings Grid */}
        {!loading && !error && listings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
        )}

        {/* Zero Results State */}
        {!loading && !error && listings.length === 0 && (
          <div className="py-8">
            <h3 className="font-semibold text-slate-900">No stays found</h3>
            <p className="text-sm text-slate-600 mt-1">
              Try changing your search or filters.
            </p>
            <button
              onClick={() => {
                setFilters({
                  search: '',
                  accommodationType: 'All',
                  genderPreference: 'All',
                  maxRent: '',
                  maxDistance: 'All',
                  occupancy: 'All',
                  sector: 'All',
                  foodIncluded: false,
                  amenities: [],
                  sort: 'distance-asc',
                });
                setTimeout(fetchListings, 50);
              }}
              className="mt-4 px-3 py-1 bg-blue-700 text-white text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}

      </main>

    </div>
  );
}
