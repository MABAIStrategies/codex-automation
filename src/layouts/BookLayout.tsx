import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { automationJourneyConfig } from '../automationJourneyConfig';

const spineGradient = 'linear-gradient(90deg, rgba(43,27,14,0.9), rgba(43,27,14,0.75))';

const BookLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 via-parchment to-amber-100 text-ink">
      <div className="flex justify-center py-6 px-4">
        <div className="w-full max-w-6xl book-surface rounded-xl overflow-hidden border border-amber-200">
          <header className="flex items-center justify-between px-6 py-3 bg-amber-50/80 border-b border-amber-200">
            <div>
              <p className="text-sm text-ink/70">This adventure is brought to you by</p>
              <strong className="text-lg">{automationJourneyConfig.brand.companyName}</strong>
            </div>
            <nav className="flex items-center gap-3 text-sm">
              <Link className="underline hover:text-gold" to="/">Cover</Link>
              <span aria-hidden>•</span>
              <Link className="underline hover:text-gold" to="/map">Title map</Link>
              <span aria-hidden>•</span>
              <Link className="underline hover:text-gold" to="/treasure">Treasure</Link>
              <span aria-hidden>•</span>
              <Link className="underline hover:text-gold" to="/checkout">Back cover</Link>
            </nav>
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
