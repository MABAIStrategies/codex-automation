import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { automationJourneyConfig } from '../automationJourneyConfig';
import { useJourney } from '../context/JourneyContext';

const spineGradient = 'linear-gradient(90deg, rgba(43,27,14,0.9), rgba(43,27,14,0.75))';

const BookLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { state } = useJourney();
  const progressSteps = [
    { label: 'Cover', match: '/' },
    { label: 'Map', match: '/map' },
    { label: 'Chapters', match: '/chapter' },
    { label: 'Treasure', match: '/treasure' },
    { label: 'Checkout', match: '/checkout' },
  ];
  const activeIndex = progressSteps.findIndex((step) =>
    step.match === '/' ? location.pathname === '/' : location.pathname.startsWith(step.match)
  );
  const cartTotals = state.cartLineItems.reduce(
    (acc, item) => {
      acc.cost += item.costUSD;
      acc.hours += item.savings.hoursPerWeek;
      acc.dollars += item.savings.dollarsPerYear;
      return acc;
    },
    { cost: 0, hours: 0, dollars: 0 }
  );
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 via-parchment to-amber-100 text-ink">
      <div className="flex justify-center py-6 px-4">
        <div className="w-full max-w-6xl book-surface rounded-xl overflow-hidden border border-amber-200">
          <header className="space-y-3 px-6 py-3 bg-amber-50/80 border-b border-amber-200">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-ink/70">This adventure is brought to you by</p>
                <strong className="text-lg">{automationJourneyConfig.brand.companyName}</strong>
              </div>
              <div className="flex items-center gap-3 text-sm flex-wrap">
                <nav className="flex items-center gap-3">
                  <Link className="underline hover:text-gold" to="/">
                    Cover
                  </Link>
                  <span aria-hidden>•</span>
                  <Link className="underline hover:text-gold" to="/map">
                    Title map
                  </Link>
                  <span aria-hidden>•</span>
                  <Link className="underline hover:text-gold" to="/treasure">
                    Treasure
                  </Link>
                  <span aria-hidden>•</span>
                  <Link className="underline hover:text-gold" to="/checkout">
                    Back cover
                  </Link>
                </nav>
                <div className="text-xs md:text-sm bg-white/70 border border-amber-200 rounded-full px-3 py-1 shadow-sm">
                  Cart: {state.cartLineItems.length} chapters • ${cartTotals.cost.toLocaleString()} • {cartTotals.hours}h/wk saved
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2" aria-label="Journey progress">
              {progressSteps.map((step, index) => (
                <div key={step.label} className="flex items-center gap-2 flex-1 min-w-[80px]">
                  <div
                    className={`h-2 rounded-full flex-1 ${index <= activeIndex ? 'bg-gold' : 'bg-amber-200'}`}
                    aria-hidden
                  />
                  <span className={`text-xs md:text-sm ${index === activeIndex ? 'font-semibold text-ink' : 'text-ink/70'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </header>
          <div className="relative grid grid-cols-[18px_1fr]">
            <div aria-hidden className="bg-amber-900/80" style={{ background: spineGradient }} />
            <motion.main
              key={location.pathname}
              initial={{ opacity: 0.6, rotateY: -6 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="page-frame min-h-[70vh]"
            >
              {children}
            </motion.main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookLayout;
