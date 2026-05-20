interface NumberPlateProps {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export function NumberPlate({ value, onChange, onSubmit, loading }: NumberPlateProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSubmit();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative flex items-center bg-yellow-400 rounded-lg overflow-hidden shadow-2xl"
        style={{ border: '3px solid #1a1a1a', minWidth: '320px' }}
      >
        <div
          className="flex items-center justify-center bg-blue-700 text-white px-3 py-2 flex-shrink-0"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)', fontSize: '10px', fontWeight: 700, letterSpacing: '1px', minHeight: '72px' }}
        >
          <span className="text-yellow-300 text-lg">★</span>
          <span className="mt-1">GB</span>
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          onKeyDown={handleKeyDown}
          placeholder="AB12 CDE"
          maxLength={8}
          className="flex-1 bg-transparent text-center font-black tracking-widest text-black outline-none placeholder-yellow-600 uppercase"
          style={{ fontSize: '2.8rem', fontFamily: '"UKNumberPlate", "Charles Wright", monospace', letterSpacing: '0.12em', padding: '8px 16px 8px 8px', minWidth: '240px' }}
          disabled={loading}
          autoComplete="off"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
