import { FileText, MapPin, Gauge } from 'lucide-react';

interface Listing {
  id: string;
  registration: string;
  dvla_data?: {
    make?: string;
    colour?: string;
    yearOfManufacture?: number;
  };
  price: number;
  mileage: number;
  condition: string;
  seller_name: string;
  seller_phone: string;
}

interface ListingsGridProps {
  listings: Listing[];
  loading: boolean;
  onViewDetails?: (id: string) => void;
}

function getConditionColor(condition: string) {
  switch (condition) {
    case 'excellent':
      return 'bg-emerald-100 text-emerald-700';
    case 'good':
      return 'bg-blue-100 text-blue-700';
    case 'fair':
      return 'bg-amber-100 text-amber-700';
    case 'needs_work':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

export function ListingsGrid({ listings, loading, onViewDetails }: ListingsGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 animate-pulse">
            <div className="h-48 bg-gray-200 rounded-lg mb-4" />
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText size={48} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-500 font-medium">No listings yet</p>
        <p className="text-gray-400 text-sm mt-1">Be the first to list a vehicle</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {listings.map((listing) => (
        <div
          key={listing.id}
          className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-200 cursor-pointer group"
          onClick={() => onViewDetails?.(listing.id)}
        >
          {/* Image placeholder */}
          <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-gray-200 group-hover:to-gray-300 transition-colors">
            <div className="text-center">
              <div className="text-4xl font-black text-gray-300 font-mono tracking-widest">
                {listing.registration}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            {/* Vehicle info */}
            <div>
              <h3 className="font-bold text-gray-900">
                {listing.dvla_data?.make || 'Vehicle'}{' '}
                <span className="text-gray-400 font-medium text-sm">
                  · {listing.dvla_data?.yearOfManufacture}
                </span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {listing.dvla_data?.colour || 'Unknown colour'}
              </p>
            </div>

            {/* Price */}
            <div className="text-2xl font-black text-gray-900">£{listing.price.toLocaleString()}</div>

            {/* Specs */}
            <div className="flex items-center gap-3 text-xs text-gray-600 pt-2 border-t border-gray-100">
              <span className="flex items-center gap-1">
                <Gauge size={13} />
                {listing.mileage.toLocaleString()} miles
              </span>
            </div>

            {/* Condition badge */}
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${getConditionColor(listing.condition)}`}>
                {listing.condition.replace('_', ' ').charAt(0).toUpperCase() + listing.condition.slice(1).replace('_', ' ')}
              </span>
              <span className="text-xs text-gray-500 font-medium">{listing.seller_name}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
