import { useState } from 'react';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: 'XS', bustCm: 80, waistCm: 62, hipCm: 88, eu: '34', us: '2' },
  { size: 'S', bustCm: 84, waistCm: 66, hipCm: 92, eu: '36', us: '4' },
  { size: 'M', bustCm: 88, waistCm: 70, hipCm: 96, eu: '38', us: '6' },
  { size: 'L', bustCm: 94, waistCm: 76, hipCm: 102, eu: '40', us: '8' },
];

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  if (!open) return null;

  const formatVal = (cm: number) =>
    unit === 'cm' ? `${cm}` : `${(cm / 2.54).toFixed(1)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-sm"
        aria-hidden="true"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Size Guide"
        className="relative z-10 w-full max-w-lg bg-surface p-8 border border-outline-variant/25 space-y-6"
      >
        <div className="flex items-start justify-between border-b border-outline-variant/20 pb-4">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
              Atelier Proportions
            </p>
            <h2 className="font-headline text-2xl mt-1">Size Guide</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="w-10 h-10 -mr-2 flex items-center justify-center hover:opacity-65 transition-opacity"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <p className="font-body text-xs text-on-surface-variant">
            Garments follow a relaxed architectural cut. Take your normal size.
          </p>
          <div className="inline-flex border border-outline-variant/40 shrink-0 ml-4">
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`px-3 py-1.5 font-label text-[10px] uppercase tracking-widest ${
                unit === 'cm'
                  ? 'bg-primary text-on-primary-fixed'
                  : 'text-outline hover:text-primary'
              }`}
            >
              CM
            </button>
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`px-3 py-1.5 font-label text-[10px] uppercase tracking-widest ${
                unit === 'in'
                  ? 'bg-primary text-on-primary-fixed'
                  : 'text-outline hover:text-primary'
              }`}
            >
              IN
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/30 font-label text-[10px] uppercase tracking-[0.18em] text-outline">
                <th className="py-3 pr-4">Size</th>
                <th className="py-3 px-3">EU</th>
                <th className="py-3 px-3">US</th>
                <th className="py-3 px-3">Bust ({unit})</th>
                <th className="py-3 px-3">Waist ({unit})</th>
                <th className="py-3 pl-3">Hip ({unit})</th>
              </tr>
            </thead>
            <tbody className="font-body text-sm tabular-nums">
              {SIZE_ROWS.map((row) => (
                <tr
                  key={row.size}
                  className="border-b border-outline-variant/15"
                >
                  <td className="py-3.5 pr-4 font-medium">{row.size}</td>
                  <td className="py-3.5 px-3 text-on-surface-variant">
                    {row.eu}
                  </td>
                  <td className="py-3.5 px-3 text-on-surface-variant">
                    {row.us}
                  </td>
                  <td className="py-3.5 px-3">{formatVal(row.bustCm)}</td>
                  <td className="py-3.5 px-3">{formatVal(row.waistCm)}</td>
                  <td className="py-3.5 pl-3">{formatVal(row.hipCm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
