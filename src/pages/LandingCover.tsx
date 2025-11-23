import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { automationJourneyConfig } from '../automationJourneyConfig';

const LandingCover = () => {
  return (
    <section className="p-8 lg:p-12">
      <div className="bg-amber-50/80 rounded-lg shadow-xl border border-amber-200 overflow-hidden">
        <div className="relative">
          <motion.div
            className="absolute top-4 left-1/2 -translate-x-1/2 bg-amber-100 px-6 py-2 rounded-full shadow"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            <p className="font-semibold text-sm">
              This adventure is brought to you by {automationJourneyConfig.brand.companyName}.
            </p>
          </motion.div>
          <div className="pt-16 pb-10 text-center space-y-6">
            <h1 className="text-3xl lg:text-4xl font-display text-ink">AI Automation Codex</h1>
            <p className="max-w-2xl mx-auto text-lg text-ink/80">
              {automationJourneyConfig.viewer.firstNamePlaceholder}, your AI automation journey starts here. Make haste, the
              competition is catching up!
            </p>
            <div className="flex items-center justify-center">
              <div className="w-28 h-28 rounded-full bg-amber-200 flex items-center justify-center border border-amber-300 shadow-inner">
                <span className="sr-only">Brand logo</span>
                <div className="w-16 h-16 bg-amber-700/20 rounded-full" />
              </div>
            </div>
            <div className="pt-4">
              <Link to="/map" className="button-cta inline-flex items-center gap-2">
                Begin
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingCover;
