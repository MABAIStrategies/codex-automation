import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { automationJourneyConfig } from '../automationJourneyConfig';
import { motion } from 'framer-motion';

const TitleMap = () => {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleConfirm = () => {
    if (selectedId) {
      navigate(`/chapter/${selectedId}`);
    }
  };

  return (
    <section className="p-6 lg:p-10">
      <div className="bg-amber-50/90 border border-amber-200 rounded-xl shadow-lg p-6 relative">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-amber-800">Title Map</p>
            <h2 className="text-2xl font-display">Chart your course</h2>
            <p className="text-ink/80 max-w-xl">
              Each waypoint reveals an automation chapter. Click to begin; your choice will sear through the parchment as the
              path ignites.
            </p>
          </div>
          <div className="flex-1 relative bg-amber-200/50 rounded-lg border border-amber-300 overflow-hidden">
            <svg viewBox="0 0 400 260" className="w-full h-full">
              <defs>
                <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="400" height="260" fill="#f7e9c8" />
              {automationJourneyConfig.chapters.map((chapter, index) => {
                const cols = 3;
                const x = 80 + (index % cols) * 120;
                const y = 80 + Math.floor(index / cols) * 80;
                return (
                  <g key={chapter.id}>
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={32}
                      className="cursor-pointer"
                      fill="url(#glow)"
                      stroke="#b1822c"
                      strokeWidth={2}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedId(chapter.id)}
                    />
                    <text
                      x={x}
                      y={y}
                      textAnchor="middle"
                      className="font-semibold"
                      style={{ pointerEvents: 'none' }}
                    >
                      {index + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {selectedId && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center" role="dialog" aria-modal>
            <div className="bg-amber-50 rounded-lg p-6 max-w-md w-full shadow-xl border border-amber-200">
              <h3 className="text-xl font-display">Are you sure?</h3>
              <p className="text-ink/80 py-2">
                You are opening {automationJourneyConfig.chapters.find((c) => c.id === selectedId)?.title}.
              </p>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 rounded-md border border-amber-300 hover:bg-amber-100"
                  onClick={() => setSelectedId(null)}
                >
                  No
                </button>
                <button className="button-cta" onClick={handleConfirm}>
                  Yes, ignite the path
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TitleMap;
