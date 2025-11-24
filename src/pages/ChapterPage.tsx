import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { automationJourneyConfig, ChapterConfig } from '../automationJourneyConfig';
import { useJourney } from '../context/JourneyContext';

const getSuggestions = (chapter: ChapterConfig) => {
  return [
    `Automate ${chapter.tools[0]} handoffs with observability`,
    `Embed success metrics for ${chapter.title}`,
    `Set weekly enablement cadence around ${chapter.tools[1] ?? 'core workflows'}`,
  ];
};

const ChapterPage = () => {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useJourney();
  const [showSuggestions, setShowSuggestions] = useState(false);

  const chapterIndex = automationJourneyConfig.chapters.findIndex((c) => c.id === chapterId);
  const chapter = automationJourneyConfig.chapters[chapterIndex];
  const isFinal = chapterIndex === automationJourneyConfig.chapters.length - 1;

  const suggestions = useMemo(() => (chapter ? getSuggestions(chapter) : []), [chapter]);

  if (!chapter) {
    return (
      <section className="p-8">
        <p>Chapter not found. Return to the <Link to="/map">map</Link>.</p>
      </section>
    );
  }

  return (
    <section className="p-6 lg:p-10 space-y-6">
      <div className="sticky top-0 bg-amber-100/80 backdrop-blur py-3 px-4 rounded-md shadow flex items-center justify-between border border-amber-200">
        <h2 className="text-xl font-display">{chapter.title}</h2>
        <span className="text-sm text-ink/70">Chapter {chapterIndex + 1} of {automationJourneyConfig.chapters.length}</span>
      </div>

      <div className="bg-amber-50/80 border border-amber-200 rounded-lg shadow p-6 space-y-4">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <div className="relative">
            <div className="aspect-video bg-amber-100 border border-amber-200 rounded-md flex items-center justify-center">
              <span className="text-sm text-ink/70">{chapter.diagram.type.toUpperCase()} diagram placeholder</span>
            </div>
            <div className="absolute inset-0 pointer-events-none border-2 border-dashed border-amber-300 rounded-md" />
          </div>
          <div className="space-y-3">
            <p className="text-lg text-ink/80">{chapter.summaryOneLiner}</p>
            <div className="flex flex-wrap gap-3">
              {chapter.hoverInfo.map((tip) => (
                <span key={tip} className="px-3 py-1 rounded-full bg-amber-200 text-sm border border-amber-300" title={tip}>
                  {tip}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Key Bank</h3>
              <div className="grid grid-cols-2 gap-2">
                {chapter.tools.map((tool) => (
                  <div key={tool} className="flex items-center gap-2 bg-amber-100 border border-amber-200 rounded px-3 py-2">
                    <div className="w-2 h-2 rounded-full bg-gold" aria-hidden />
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-3 md:gap-6 justify-between items-center pt-4">
          <div className="text-sm text-ink/70">
            Impl hours: {chapter.pricing.implHours} • Cost: ${chapter.pricing.costUSD.toLocaleString()} • Savings: {chapter.savings.hoursPerWeek}h/week
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              className="px-4 py-2 rounded-md border border-amber-300 hover:bg-amber-100"
              onClick={() => navigate(chapterIndex === 0 ? '/map' : `/chapter/${automationJourneyConfig.chapters[chapterIndex - 1].id}`)}
            >
              Previous
            </button>
            <button className="px-4 py-2 rounded-md border border-amber-300 hover:bg-amber-100" onClick={() => setShowSuggestions(true)}>
              Suggestions
            </button>
            <button
              className="button-cta"
              onClick={() => {
                dispatch({ type: 'ADD_CHAPTER', chapter });
                dispatch({
                  type: 'LOG_EVENT',
                  event: {
                    id: `${Date.now()}-${chapter.id}-cart`,
                    title: 'Added to cart',
                    detail: chapter.title,
                    timestamp: new Date().toISOString(),
                    chapterId: chapter.id,
                    kind: 'cart',
                  },
                });
              }}
            >
              Add to cart
            </button>
            <button
              className={`px-4 py-2 rounded-md border ${isFinal ? 'bg-gold text-ink shadow-lg' : 'border-amber-300 hover:bg-amber-100'}`}
              onClick={() => navigate(isFinal ? '/treasure' : `/chapter/${automationJourneyConfig.chapters[chapterIndex + 1].id}`)}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {showSuggestions && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center" role="dialog" aria-modal>
          <div className="bg-amber-50 rounded-lg p-6 max-w-lg w-full shadow-xl border border-amber-200 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-display">Suggestions</h3>
              <button onClick={() => setShowSuggestions(false)} aria-label="Close" className="text-sm underline">Close</button>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-ink/80">
              {suggestions.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export default ChapterPage;
