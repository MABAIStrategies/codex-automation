import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { automationJourneyConfig } from '../automationJourneyConfig';
import { useJourney } from '../context/JourneyContext';
import { calculateAnnualValue, calculateMultiYearRoi, calculatePaybackWeeks, totalImplementationHours } from '../utils/roi';

const ExecutiveSummaryROI = () => {
  const { state, dispatch } = useJourney();
  const navigate = useNavigate();
  const [showMethodology, setShowMethodology] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const annualValue = useMemo(() => calculateAnnualValue(state.roiInputs), [state.roiInputs]);
  const lastChapterId = automationJourneyConfig.chapters[automationJourneyConfig.chapters.length - 1]?.id;
  const applyPlaybook = (playbookId: string) => {
    const preset = automationJourneyConfig.playbooks.find((p) => p.id === playbookId);
    if (!preset) return;
    dispatch({ type: 'SET_ROI_INPUTS', values: preset.roiInputs });
    if (preset.packageTier) {
      const pkg = automationJourneyConfig.packages.find((p) => p.tier === preset.packageTier);
      if (pkg) {
        dispatch({ type: 'SELECT_PACKAGE', packageConfig: pkg });
      }
    }
    dispatch({
      type: 'LOG_EVENT',
      event: {
        id: `${Date.now()}-${playbookId}`,
        title: 'Scenario playbook applied',
        detail: preset.name,
        timestamp: new Date().toISOString(),
        kind: 'roi',
      },
    });
  };
  const roiPresets: { label: string; values: Record<string, number>; helper: string }[] = [
    { label: 'Conservative', values: { avgHourlyCost: 55, hoursSavedPerWeek: 6, automationUptakeRate: 60 }, helper: 'Lower adoption, early proof of value' },
    { label: 'Balanced', values: { avgHourlyCost: 75, hoursSavedPerWeek: 10, automationUptakeRate: 75 }, helper: 'Typical mid-market rollout' },
    { label: 'Aggressive', values: { avgHourlyCost: 95, hoursSavedPerWeek: 14, automationUptakeRate: 90 }, helper: 'High adoption with enablement' },
  ];

  return (
    <section className="p-6 lg:p-10 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-800">Treasure</p>
          <h2 className="text-3xl font-display">Executive Summary & ROI</h2>
          <p className="text-ink/70 max-w-2xl">Where the journey reveals its treasure: quantified time savings, packages, and payback.</p>
        </div>
        <button className="px-4 py-2 rounded-md border border-amber-300 hover:bg-amber-100" onClick={() => setShowSuggestions(true)}>
          Value Balance
        </button>
      </header>

      <div className="grid lg:grid-cols-4 gap-4">
        <MetricCard title="Estimated time saved" value={`${Math.round(annualValue / (state.roiInputs['avgHourlyCost'] || 1))} hrs/year`} />
        <MetricCard title="Estimated annual ROI" value={`$${Math.round(annualValue).toLocaleString()}`} />
        <MetricCard
          title="Estimated payback"
          value={`${calculatePaybackWeeks((state.selectedPackage?.priceUSD ?? 8000), state.roiInputs).toFixed(1)} weeks`}
        />
        <MetricCard title="Implementation time" value={`${totalImplementationHours()} hrs`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-4">
          <h3 className="text-xl font-semibold">ROI calculator</h3>
          <div className="space-y-2" aria-label="Scenario playbooks">
            <p className="text-sm text-ink/70">Playbooks</p>
            <div className="flex flex-wrap gap-2">
              {automationJourneyConfig.playbooks.map((playbook) => (
                <button
                  key={playbook.id}
                  className="px-3 py-2 rounded-md border border-amber-300 bg-white/80 hover:bg-amber-100 text-sm"
                  onClick={() => applyPlaybook(playbook.id)}
                >
                  {playbook.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="ROI presets">
            {roiPresets.map((preset) => (
              <button
                key={preset.label}
                className="px-3 py-1 text-sm rounded-full border border-amber-300 bg-white/70 hover:bg-amber-100"
                onClick={() => dispatch({ type: 'SET_ROI_INPUTS', values: preset.values })}
              >
                {preset.label}
                <span className="sr-only">{preset.helper}</span>
              </button>
            ))}
          </div>
          <div className="space-y-4">
            {automationJourneyConfig.roi.sliders.map((slider) => (
              <div key={slider.id}>
                <div className="flex justify-between text-sm">
                  <label htmlFor={slider.id}>{slider.label}</label>
                  <span className="font-semibold">{state.roiInputs[slider.id]}</span>
                </div>
                <input
                  id={slider.id}
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={state.roiInputs[slider.id]}
                  onChange={(e) => dispatch({ type: 'SET_ROI_INPUT', sliderId: slider.id, value: Number(e.target.value) })}
                  className="w-full accent-gold"
                />
              </div>
            ))}
          </div>
          <div className="text-sm text-ink/70">
            Formulas:
            <ul className="list-disc pl-5">
              <li>{automationJourneyConfig.roi.formulas.annualValue}</li>
              <li>{automationJourneyConfig.roi.formulas.paybackWeeks}</li>
              <li>{automationJourneyConfig.roi.formulas.adoptionAdjustment}</li>
            </ul>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-4">
          <h3 className="text-xl font-semibold">Packages</h3>
          <div className="grid md:grid-cols-3 gap-3">
            {automationJourneyConfig.packages.map((pkg) => {
              const included = pkg.includedChapterIds.length;
              const isSelected = state.selectedPackage?.tier === pkg.tier;
              return (
                <button
                  key={pkg.tier}
                  onClick={() => {
                    dispatch({ type: 'SELECT_PACKAGE', packageConfig: pkg });
                    dispatch({
                      type: 'LOG_EVENT',
                      event: {
                        id: `${Date.now()}-${pkg.tier}`,
                        title: 'Package selected',
                        detail: `${pkg.tier} at $${pkg.priceUSD.toLocaleString()}`,
                        timestamp: new Date().toISOString(),
                        kind: 'package',
                      },
                    });
                  }}
                  className={`text-left rounded-lg border p-3 shadow-sm transition ${isSelected ? 'border-gold bg-amber-100' : 'border-amber-200 hover:border-amber-300'}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{pkg.tier}</p>
                    <span className="text-sm">${pkg.priceUSD.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-ink/70">{pkg.description}</p>
                  <p className="text-sm mt-2">{included} chapters</p>
                </button>
              );
            })}
          </div>
          <div className="bg-white/70 border border-amber-200 rounded-md p-3 text-sm text-ink/80">
            <p className="font-semibold">Net annual ROI (after package)</p>
            <table className="w-full text-left mt-2">
              <thead>
                <tr>
                  <th>Year 1</th>
                  <th>Year 2</th>
                  <th>Year 3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  {calculateMultiYearRoi(state.selectedPackage?.priceUSD ?? 8000, state.roiInputs).map((value, idx) => (
                    <td key={idx}>${Math.round(value).toLocaleString()}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <details className="bg-white/60 rounded-md p-3 border border-amber-200" open={showMethodology}>
            <summary className="cursor-pointer font-semibold" onClick={() => setShowMethodology((v) => !v)}>
              Methodology & assumptions
            </summary>
            <p className="text-sm text-ink/80 mt-2">{automationJourneyConfig.roi.assumptions}</p>
          </details>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4">
        <button
          className="px-4 py-2 rounded-md border border-amber-300 hover:bg-amber-100"
          onClick={() => navigate(lastChapterId ? `/chapter/${lastChapterId}` : '/map')}
        >
          Previous
        </button>
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-md border border-amber-300 hover:bg-amber-100" onClick={() => setShowSuggestions(true)}>
            Suggestions
          </button>
          <button className="button-cta" onClick={() => navigate('/checkout')}>
            Proceed to checkout
          </button>
        </div>
      </div>

      {showSuggestions && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center" role="dialog" aria-modal>
          <div className="bg-amber-50 rounded-lg p-6 max-w-lg w-full shadow-xl border border-amber-200 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-display">Value Balance</h3>
              <button onClick={() => setShowSuggestions(false)} aria-label="Close" className="text-sm underline">Close</button>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-ink/80">
              <li>Lean into chapters with highest hours-saved per hour of implementation.</li>
              <li>Start with Core tier and expand once adoption exceeds 80%.</li>
              <li>Instrument before rollout to showcase wins inside weekly business reviews.</li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

const MetricCard = ({ title, value }: { title: string; value: string }) => (
  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 shadow-sm">
    <p className="text-sm text-ink/70">{title}</p>
    <p className="text-2xl font-semibold">{value}</p>
  </div>
);

export default ExecutiveSummaryROI;
