import { CheckCircle, XCircle, AlertCircle, Calendar, Zap, Droplets, Car, FileText, Globe, Weight } from 'lucide-react';
import type { VehicleData } from '../types/vehicle';

interface VehicleResultProps {
  data: VehicleData;
}

function StatusBadge({ status, type }: { status: string; type: 'tax' | 'mot' }) {
  const isTaxed = status === 'Taxed';
  const isValid = type === 'mot' ? status === 'Valid' : isTaxed;
  const isSorn = status === 'SORN';

  if (isValid) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-700">
        <CheckCircle size={14} />
        {status}
      </span>
    );
  }
  if (isSorn) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-amber-100 text-amber-700">
        <AlertCircle size={14} />
        {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-red-100 text-red-700">
      <XCircle size={14} />
      {status}
    </span>
  );
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return 'Not available';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatMonth(monthStr?: string): string {
  if (!monthStr) return 'Not available';
  const [year, month] = monthStr.split('-');
  const d = new Date(parseInt(year), parseInt(month) - 1);
  return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

function DataRow({ label, value, icon: Icon }: { label: string; value: string | number; icon?: React.ComponentType<{ size?: number; className?: string }> }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="flex items-center gap-2 text-sm text-gray-500">
        {Icon && <Icon size={15} className="text-gray-400" />}
        {label}
      </span>
      <span className="text-sm font-semibold text-gray-800 text-right max-w-[55%]">{value}</span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">{title}</h3>
      </div>
      <div className="px-5">{children}</div>
    </div>
  );
}

export function VehicleResult({ data }: VehicleResultProps) {
  const taxExpired = data.taxStatus !== 'Taxed' && data.taxStatus !== 'SORN';
  const motExpired = data.motStatus !== 'Valid';

  return (
    <div className="w-full max-w-xl mx-auto space-y-4 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-2xl font-black tracking-widest text-gray-900 font-mono">{data.registrationNumber}</div>
            <div className="text-lg font-bold text-gray-700 mt-0.5">
              {data.make} <span className="text-gray-400 font-medium">· {data.colour}</span>
            </div>
            {data.yearOfManufacture && (
              <div className="text-sm text-gray-500 mt-0.5">{data.yearOfManufacture} · {data.fuelType}</div>
            )}
          </div>
          <div className="flex-shrink-0 bg-blue-50 rounded-xl p-3">
            <Car size={28} className="text-blue-600" />
          </div>
        </div>
      </div>

      {/* Tax & MOT Status */}
      <div className="grid grid-cols-2 gap-3">
        <div className={`rounded-2xl p-4 border ${taxExpired ? 'bg-red-50 border-red-200' : data.taxStatus === 'SORN' ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
          <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Road Tax</div>
          <StatusBadge status={data.taxStatus} type="tax" />
          {data.taxDueDate && (
            <div className="mt-2 text-xs text-gray-500">Due {formatDate(data.taxDueDate)}</div>
          )}
        </div>
        <div className={`rounded-2xl p-4 border ${motExpired ? 'bg-red-50 border-red-200' : 'bg-emerald-50 border-emerald-200'}`}>
          <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">MOT</div>
          <StatusBadge status={data.motStatus} type="mot" />
          {data.motExpiryDate && (
            <div className="mt-2 text-xs text-gray-500">Expires {formatDate(data.motExpiryDate)}</div>
          )}
        </div>
      </div>

      {/* Registration Details */}
      <Section title="Registration">
        {data.monthOfFirstRegistration && (
          <DataRow label="First Registered" value={formatMonth(data.monthOfFirstRegistration)} icon={Calendar} />
        )}
        {data.monthOfFirstDvlaRegistration && (
          <DataRow label="DVLA Registered" value={formatMonth(data.monthOfFirstDvlaRegistration)} icon={Calendar} />
        )}
        {data.dateOfLastV5CIssued && (
          <DataRow label="Last V5C Issued" value={formatDate(data.dateOfLastV5CIssued)} icon={FileText} />
        )}
        {data.typeApproval && (
          <DataRow label="Type Approval" value={data.typeApproval} icon={FileText} />
        )}
        {data.markedForExport !== undefined && (
          <DataRow label="Marked for Export" value={data.markedForExport ? 'Yes' : 'No'} icon={Globe} />
        )}
      </Section>

      {/* Technical */}
      <Section title="Technical Specifications">
        {data.engineCapacity && (
          <DataRow label="Engine Capacity" value={`${data.engineCapacity}cc`} icon={Zap} />
        )}
        <DataRow label="Fuel Type" value={data.fuelType} icon={Droplets} />
        {data.co2Emissions && (
          <DataRow label="CO2 Emissions" value={`${data.co2Emissions} g/km`} icon={Globe} />
        )}
        {data.euroStatus && (
          <DataRow label="Euro Status" value={data.euroStatus} />
        )}
        {data.realDrivingEmissions && (
          <DataRow label="Real Driving Emissions" value={data.realDrivingEmissions} />
        )}
        {data.wheelplan && (
          <DataRow label="Wheelplan" value={data.wheelplan} icon={Car} />
        )}
        {data.revenueWeight && (
          <DataRow label="Revenue Weight" value={`${data.revenueWeight.toLocaleString()} kg`} icon={Weight} />
        )}
      </Section>

      <p className="text-xs text-center text-gray-400 pb-2">
        Data sourced from the DVLA Vehicle Enquiry Service. For official checks visit{' '}
        <span className="underline">gov.uk</span>.
      </p>
    </div>
  );
}
