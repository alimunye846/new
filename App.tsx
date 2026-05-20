import { useState, useEffect } from 'react';
import { Search, RotateCcw, ShieldCheck, Info, Tag } from 'lucide-react';
import { NumberPlate } from './components/NumberPlate';
import { VehicleResult } from './components/VehicleResult';
import { SellCarForm } from './components/SellCarForm';
import { ListingsGrid } from './components/ListingsGrid';
import { supabase } from './lib/supabase';
import type { VehicleData } from './types/vehicle';
import type { SellCarData } from './components/SellCarForm';

type AppState = 'idle' | 'loading' | 'result' | 'error';
type Tab = 'check' | 'sell';

export default function App() {
  const [tab, setTab] = useState<Tab>('check');
  const [reg, setReg] = useState('');
  const [state, setState] = useState<AppState>('idle');
  const [vehicle, setVehicle] = useState<VehicleData | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [showSellForm, setShowSellForm] = useState(false);
  const [listings, setListings] = useState<any[]>([]);
  const [listingsLoading, setListingsLoading] = useState(false);
  const [sellLoading, setSellLoading] = useState(false);

  const handleSearch = async () => {
    const cleaned = reg.replace(/\s+/g, '').toUpperCase();
    if (!cleaned) return;

    setState('loading');
    setVehicle(null);
    setErrorMsg('');

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/dvla-check`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ registration: cleaned }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
        setState('error');
        return;
      }

      setVehicle(data);
      setState('result');
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setVehicle(null);
    setErrorMsg('');
    setReg('');
  };

  const loadListings = async () => {
    setListingsLoading(true);
    try {
      const { data, error } = await supabase
        .from('car_listings')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setListings(data || []);
    } catch (err) {
      console.error('Failed to load listings:', err);
    } finally {
      setListingsLoading(false);
    }
  };

  useEffect(() => {
    if (tab === 'sell') {
      loadListings();
    }
  }, [tab]);

  const handleSellCar = async (formData: SellCarData) => {
    setSellLoading(true);
    try {
      const { error } = await supabase.from('car_listings').insert({
        ...formData,
        seller_id: `seller_${Date.now()}`,
      });

      if (error) throw error;

      setShowSellForm(false);
      setVehicle(null);
      setState('idle');
      setReg('');
      await loadListings();
    } catch (err: any) {
      throw new Error(err.message || 'Failed to create listing');
    } finally {
      setSellLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Header */}
      <header className="pt-10 pb-6 px-4 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="bg-blue-500 p-2 rounded-xl">
            <ShieldCheck size={22} className="text-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">VehicleCheck</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
          {tab === 'check' ? 'Instant Vehicle Check' : 'Sell Your Car'}
        </h1>
        <p className="text-blue-300 mt-2 text-sm sm:text-base max-w-sm mx-auto">
          {tab === 'check'
            ? 'Real DVLA data — tax, MOT, make, fuel type and more in seconds.'
            : 'List your vehicle with full DVLA details'}
        </p>

        {/* Tabs */}
        <div className="flex gap-2 justify-center mt-6">
          <button
            onClick={() => { setTab('check'); setShowSellForm(false); setState('idle'); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              tab === 'check'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-white/10 text-blue-200 hover:bg-white/20'
            }`}
          >
            <ShieldCheck size={16} />
            Check
          </button>
          <button
            onClick={() => setTab('sell')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              tab === 'sell'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-white/10 text-blue-200 hover:bg-white/20'
            }`}
          >
            <Tag size={16} />
            Sell
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="px-4 pb-16">
        {tab === 'check' ? (
        <div className="max-w-xl mx-auto">
          {state !== 'result' && (
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 sm:p-8 mb-6">
              <p className="text-blue-200 text-sm text-center mb-5">Enter a UK registration number</p>

              <NumberPlate
                value={reg}
                onChange={setReg}
                onSubmit={handleSearch}
                loading={state === 'loading'}
              />

              <button
                onClick={handleSearch}
                disabled={state === 'loading' || !reg.trim()}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 text-base shadow-lg shadow-blue-500/30 active:scale-95"
              >
                {state === 'loading' ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Checking DVLA...
                  </>
                ) : (
                  <>
                    <Search size={18} />
                    Check Vehicle
                  </>
                )}
              </button>

              {state === 'error' && (
                <div className="mt-4 flex items-start gap-2 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl px-4 py-3 text-sm">
                  <Info size={16} className="flex-shrink-0 mt-0.5" />
                  {errorMsg}
                </div>
              )}
            </div>
          )}

          {state === 'result' && vehicle && (
            <>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold text-lg">Vehicle Details</h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowSellForm(true)}
                    className="flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 text-sm font-medium transition-colors"
                  >
                    <Tag size={14} />
                    Sell this
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 text-blue-300 hover:text-white text-sm font-medium transition-colors"
                  >
                    <RotateCcw size={14} />
                    New search
                  </button>
                </div>
              </div>
              <VehicleResult data={vehicle} />
            </>
          )}

          {/* Feature pills */}
          {state === 'idle' && (
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {['Tax status', 'MOT expiry', 'Make & model', 'Engine size', 'CO2 emissions', 'Fuel type'].map((f) => (
                <span key={f} className="text-xs bg-white/10 text-blue-200 px-3 py-1 rounded-full border border-white/10">
                  {f}
                </span>
              ))}
            </div>
          )}
        </div>
        ) : (
        <div className="max-w-6xl mx-auto">
          <ListingsGrid listings={listings} loading={listingsLoading} />
        </div>
        )}
      </main>

      {/* Sell Car Form Modal */}
      {showSellForm && vehicle && (
        <SellCarForm
          vehicle={vehicle}
          onSubmit={handleSellCar}
          onClose={() => setShowSellForm(false)}
          loading={sellLoading}
        />
      )}
    </div>
  );
}
