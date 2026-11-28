import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import ReviewSection from '../components/ReviewSection';
import MapView from '../components/MapView';

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const fetchListing = async (retryCount = 0) => {
      try {
        setLoading(true);
        const res = await api.get(`/listings/${id}`);
        if (res.data.success) {
          setListing(res.data.listing);
          setError('');
          setLoading(false);
        }
      } catch (err) {
        if (retryCount < 3) {
          setTimeout(() => fetchListing(retryCount + 1), 1500);
        } else {
          setError(err.response?.data?.message || 'Failed to load stay details');
          setLoading(false);
        }
      }
    };

    fetchListing();
  }, [id]);

  const handleDeleteListing = async () => {
    if (!window.confirm('Are you sure you want to permanently delete this listing?')) return;
    try {
      const res = await api.delete(`/listings/${id}`);
      if (res.data.success) {
        alert('Listing removed successfully');
        navigate('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete listing');
    }
  };

  const handleReviewAdded = (newReview) => {
    setListing((prev) => {
      const updatedReviews = [newReview, ...(prev.reviews || [])];
      const avg =
        updatedReviews.reduce((acc, review) => acc + review.rating, 0) / updatedReviews.length;
      return {
        ...prev,
        reviews: updatedReviews,
        rating: parseFloat(avg.toFixed(1)),
        numReviews: updatedReviews.length,
      };
    });
  };

  const handleReviewDeleted = (reviewId) => {
    setListing((prev) => {
      const remaining = (prev.reviews || []).filter((review) => review._id !== reviewId);
      const avg =
        remaining.length > 0
          ? remaining.reduce((acc, review) => acc + review.rating, 0) / remaining.length
          : 0;
      return {
        ...prev,
        reviews: remaining,
        rating: parseFloat(avg.toFixed(1)),
        numReviews: remaining.length,
      };
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-sm text-slate-600">
        Loading stay details...
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <p className="text-red-700 mb-3">{error || 'Stay not found'}</p>
        <Link to="/" className="text-sm text-blue-700 underline">
          Back to stays
        </Link>
      </div>
    );
  }

  const isOwner =
    user && (user.id === listing.owner?._id || user._id === listing.owner?._id || user.role === 'admin');
  const cleanPhone = listing.contactNumber?.replace(/[^0-9]/g, '');
  const images = listing.images || [];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="text-sm text-blue-700 underline">
          Back to stays
        </Link>
        {isOwner && (
          <div className="flex gap-4 text-sm">
            <Link to={`/listings/${listing._id}/edit`} className="text-blue-700 underline">
              Edit stay
            </Link>
            <button onClick={handleDeleteListing} className="text-red-700 underline">
              Delete stay
            </button>
          </div>
        )}
      </div>

      <header className="border-b border-slate-200 pb-4">
        <p className="text-sm text-slate-600">
          {listing.accommodationType} · {listing.genderPreference} preference
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">{listing.title}</h1>
        <p className="mt-2 text-sm text-slate-600">
          {listing.sector}, Faridabad · {listing.address}
        </p>
        <p className="mt-1 text-sm text-slate-600">
          {listing.distanceFromYMCA} km from YMCA · About {listing.walkingTimeToYMCA} minutes on foot
          {listing.rating > 0 && ` · ${listing.rating} rating from ${listing.numReviews} reviews`}
        </p>
      </header>

      {images.length > 0 && (
        <section aria-label="Stay photos" className="space-y-2">
          <div className="h-64 sm:h-96 bg-slate-100 border border-slate-200">
            <img
              src={images[activeImageIndex]?.url || images[0]?.url}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-pressed={activeImageIndex === index}
                  className={`w-20 h-16 flex-shrink-0 border ${
                    activeImageIndex === index ? 'border-blue-700' : 'border-slate-200'
                  }`}
                >
                  <img src={image.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="font-semibold text-slate-900">About this stay</h2>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {listing.description}
            </p>
          </section>

          <section className="border-t border-slate-200 pt-5">
            <h2 className="font-semibold text-slate-900">Details</h2>
            <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-slate-500">Occupancy</dt>
                <dd className="text-slate-900">{listing.occupancy}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Curfew</dt>
                <dd className="text-slate-900">{listing.curfewTime || 'Not specified'}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Food</dt>
                <dd className="text-slate-900">
                  {listing.foodIncluded ? 'Included in rent' : 'Not included'}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Maintenance</dt>
                <dd className="text-slate-900">
                  {listing.maintenanceCharges
                    ? `₹${listing.maintenanceCharges} per month`
                    : 'Included or not specified'}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Security deposit</dt>
                <dd className="text-slate-900">
                  {listing.securityDeposit
                    ? `₹${listing.securityDeposit.toLocaleString('en-IN')}`
                    : 'Not specified'}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Nearest metro</dt>
                <dd className="text-slate-900">{listing.nearestMetro || 'Not specified'}</dd>
              </div>
            </dl>
          </section>

          <section className="border-t border-slate-200 pt-5">
            <h2 className="font-semibold text-slate-900">Amenities</h2>
            {listing.amenities?.length ? (
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                {listing.amenities.map((amenity) => (
                  <li key={amenity}>{amenity}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-600">No amenities listed.</p>
            )}
          </section>

          <section className="border-t border-slate-200 pt-5 space-y-3">
            <h2 className="font-semibold text-slate-900">Location</h2>
            <p className="text-sm text-slate-700">
              {listing.address}, {listing.sector}, Faridabad
            </p>
            <MapView
              coordinates={listing.locationCoordinates}
              title={listing.title}
              sector={listing.sector}
            />
          </section>

          <section className="border-t border-slate-200 pt-5 space-y-4">
            <h2 className="font-semibold text-slate-900">
              Reviews ({listing.reviews?.length || 0})
            </h2>
            <ReviewSection
              listingId={listing._id}
              reviews={listing.reviews || []}
              onReviewAdded={handleReviewAdded}
              onReviewDeleted={handleReviewDeleted}
            />
          </section>
        </div>

        <aside className="border border-slate-200 bg-white p-5 space-y-4">
          <section>
            <p className="text-sm text-slate-600">Monthly rent</p>
            <p className="text-2xl font-semibold text-slate-900">
              ₹{listing.rent?.toLocaleString('en-IN')}
            </p>
            {listing.securityDeposit > 0 && (
              <p className="text-sm text-slate-600 mt-1">
                Deposit: ₹{listing.securityDeposit.toLocaleString('en-IN')}
              </p>
            )}
          </section>

          <section className="border-t border-slate-200 pt-4 text-sm">
            <h2 className="font-semibold text-slate-900">Contact</h2>
            <p className="mt-1 text-slate-700">{listing.owner?.name || 'Stay owner'}</p>
            {listing.contactNumber && (
              <div className="mt-3 grid gap-2">
                <a
                  href={`tel:${listing.contactNumber}`}
                  className="block border border-blue-700 bg-blue-700 px-4 py-2 text-center text-sm font-medium text-white"
                >
                  Call {listing.contactNumber}
                </a>
                <a
                  href={`https://wa.me/${cleanPhone}?text=Hi,%20I%20am%20interested%20in%20your%20listing:%20${encodeURIComponent(
                    listing.title
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-slate-700 px-4 py-2 text-center text-sm font-medium text-slate-800"
                >
                  Chat on WhatsApp
                </a>
              </div>
            )}
          </section>

          <p className="border-t border-slate-200 pt-4 text-xs text-slate-600">
            Visit the property and confirm rent and deposit terms before making a payment.
          </p>
        </aside>
      </div>
    </main>
  );
}
