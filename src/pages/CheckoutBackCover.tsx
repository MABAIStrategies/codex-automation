import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { automationJourneyConfig } from '../automationJourneyConfig';
import { useJourney } from '../context/JourneyContext';
import { calculateAnnualValue } from '../utils/roi';

const CheckoutBackCover = () => {
  const { state } = useJourney();
  const navigate = useNavigate();
  const [paid, setPaid] = useState(false);
  const selectedPackage = state.selectedPackage ?? automationJourneyConfig.packages.find((pkg) => pkg.tier === 'Growth');
  const annualValue = calculateAnnualValue(state.roiInputs);
  const totals = state.cartLineItems.reduce(
    (acc, item) => {
      acc.cost += item.costUSD;
      acc.hours += item.savings.hoursPerWeek;
      acc.dollars += item.savings.dollarsPerYear;
      return acc;
    },
    { cost: 0, hours: 0, dollars: 0 }
  );
  const projectedNet = annualValue - (selectedPackage?.priceUSD ?? 0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setPaid(true);
    setTimeout(() => navigate('/'), 2200);
  };

  if (paid) {
    return (
      <section className="p-8 text-center space-y-4">
        <h2 className="text-3xl font-display">Welcome home, hero.</h2>
        <p className="text-ink/70">Your expedition unlocked the codex. Our team will reach out to book your implementation call.</p>
        <button className="button-cta" onClick={() => navigate('/')}>Back to cover</button>
      </section>
    );
  }

  return (
    <section className="p-6 lg:p-10 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-800">Back Cover</p>
          <h2 className="text-3xl font-display">Secure the codex</h2>
          <p className="text-ink/70">Cart summary, chosen package, and a ceremonial payment form (demo only).</p>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="text-xl font-semibold mb-2">Cart summary</h3>
            {state.cartLineItems.length === 0 ? (
              <p className="text-ink/70">No chapters added yet.</p>
            ) : (
              <ul className="space-y-2">
                {state.cartLineItems.map((item) => (
                  <li key={item.chapterId} className="flex justify-between text-sm bg-white/70 p-3 rounded border border-amber-200">
                    <span>{item.title}</span>
                    <span>${item.costUSD.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="text-xl font-semibold mb-2">Selected package</h3>
            {selectedPackage ? (
              <div className="space-y-1">
                <p className="font-semibold">{selectedPackage.tier}</p>
                <p className="text-sm text-ink/70">{selectedPackage.description}</p>
                <p className="text-sm">Price: ${selectedPackage.priceUSD.toLocaleString()}</p>
              </div>
            ) : (
              <p className="text-ink/70">No package chosen. Defaulting to Growth at checkout.</p>
            )}
          </div>
        </div>
        <div className="bg-white/80 border border-amber-200 rounded-lg p-4 shadow-md space-y-3">
          <h3 className="text-xl font-semibold">Impact & payment</h3>
          <div className="grid grid-cols-2 gap-2 text-sm bg-amber-50 border border-amber-200 rounded-md p-3">
            <div>
              <p className="text-ink/70">Cart cost</p>
              <p className="font-semibold">${totals.cost.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-ink/70">Hours saved / wk</p>
              <p className="font-semibold">{totals.hours}</p>
            </div>
            <div>
              <p className="text-ink/70">Annual savings</p>
              <p className="font-semibold">${totals.dollars.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-ink/70">Net ROI vs. package</p>
              <p className="font-semibold">${Math.round(projectedNet).toLocaleString()}</p>
            </div>
          </div>
          <p className="text-sm text-ink/70">Annual ROI forecast: ${Math.round(annualValue).toLocaleString()}</p>
          <form className="space-y-3" onSubmit={handleSubmit}>
            <label className="block text-sm">
              Cardholder name
              <input className="mt-1 w-full border border-amber-300 rounded px-3 py-2" required />
            </label>
            <label className="block text-sm">
              Card number
              <input className="mt-1 w-full border border-amber-300 rounded px-3 py-2" required inputMode="numeric" pattern="[0-9]{16}" />
            </label>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <label>
                Expiry
                <input className="mt-1 w-full border border-amber-300 rounded px-3 py-2" placeholder="MM/YY" required />
              </label>
              <label>
                CVC
                <input className="mt-1 w-full border border-amber-300 rounded px-3 py-2" required inputMode="numeric" pattern="[0-9]{3}" />
              </label>
            </div>
            <button type="submit" className="button-cta w-full">Pay now</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CheckoutBackCover;
