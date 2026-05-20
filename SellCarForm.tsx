import { useState } from 'react';
import { X, Upload, AlertCircle } from 'lucide-react';
import type { VehicleData } from '../types/vehicle';

interface SellCarFormProps {
  vehicle: VehicleData;
  onSubmit: (data: SellCarData) => Promise<void>;
  onClose: () => void;
  loading: boolean;
}

export interface SellCarData {
  registration: string;
  dvla_data: VehicleData;
  seller_name: string;
  seller_email: string;
  seller_phone: string;
  price: number;
  mileage: number;
  description: string;
  condition: 'excellent' | 'good' | 'fair' | 'needs_work';
  images: string[];
}

export function SellCarForm({ vehicle, onSubmit, onClose, loading }: SellCarFormProps) {
  const [formData, setFormData] = useState<SellCarData>({
    registration: vehicle.registrationNumber,
    dvla_data: vehicle,
    seller_name: '',
    seller_email: '',
    seller_phone: '',
    price: 0,
    mileage: 0,
    description: '',
    condition: 'good',
    images: [],
  });

  const [error, setError] = useState('');

  const handleChange = (field: keyof SellCarData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.seller_name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!formData.seller_email.trim()) {
      setError('Please enter your email');
      return;
    }
    if (!formData.seller_phone.trim()) {
      setError('Please enter your phone number');
      return;
    }
    if (formData.price <= 0) {
      setError('Please enter a valid price');
      return;
    }
    if (formData.mileage < 0) {
      setError('Please enter valid mileage');
      return;
    }

    try {
      await onSubmit(formData);
    } catch (err: any) {
      setError(err.message || 'Failed to create listing');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Sell This Vehicle</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Vehicle summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-xs text-blue-600 font-bold uppercase mb-1">Vehicle Details (From DVLA)</p>
            <p className="text-sm font-bold text-gray-900">
              {vehicle.make} · {vehicle.colour} · {vehicle.yearOfManufacture}
            </p>
            <p className="text-xs text-gray-500 mt-1">{vehicle.registrationNumber}</p>
          </div>

          {/* Seller info */}
          <div className="space-y-4 border-b border-gray-200 pb-4">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Your Details</p>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">Full Name</label>
              <input
                type="text"
                value={formData.seller_name}
                onChange={(e) => handleChange('seller_name', e.target.value)}
                placeholder="John Smith"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">Email</label>
              <input
                type="email"
                value={formData.seller_email}
                onChange={(e) => handleChange('seller_email', e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">Phone</label>
              <input
                type="tel"
                value={formData.seller_phone}
                onChange={(e) => handleChange('seller_phone', e.target.value)}
                placeholder="07700 900000"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
            </div>
          </div>

          {/* Listing details */}
          <div className="space-y-4 border-b border-gray-200 pb-4">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Listing Details</p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Price (£)</label>
                <input
                  type="number"
                  value={formData.price || ''}
                  onChange={(e) => handleChange('price', parseInt(e.target.value) || 0)}
                  placeholder="15000"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={loading}
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Mileage</label>
                <input
                  type="number"
                  value={formData.mileage || ''}
                  onChange={(e) => handleChange('mileage', parseInt(e.target.value) || 0)}
                  placeholder="45000"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={loading}
                  min="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">Condition</label>
              <select
                value={formData.condition}
                onChange={(e) => handleChange('condition', e.target.value as any)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              >
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="needs_work">Needs work</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Describe the vehicle's condition, any notable features, service history, etc."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                disabled={loading}
              />
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          {/* Submit buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-4 py-3 text-gray-700 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-3 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Creating Listing...
                </>
              ) : (
                <>
                  <Upload size={16} />
                  List for Sale
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
