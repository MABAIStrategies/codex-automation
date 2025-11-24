import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { automationJourneyConfig, ChapterConfig, PackageConfig } from '../automationJourneyConfig';

export type CartLineItem = {
  chapterId: string;
  title: string;
  costUSD: number;
  savings: {
    hoursPerWeek: number;
    dollarsPerYear: number;
  };
};

export type JourneyState = {
  selectedChapterIds: string[];
  cartLineItems: CartLineItem[];
  roiInputs: Record<string, number>;
  currentChapterIndex: number;
  selectedPackage?: PackageConfig;
  missionLog: JourneyEvent[];
};

export type JourneyEvent = {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  chapterId?: string;
  kind: 'navigation' | 'cart' | 'roi' | 'package' | 'note';
};

const defaultRoiInputs = automationJourneyConfig.roi.sliders.reduce<Record<string, number>>((acc, slider) => {
  acc[slider.id] = slider.default;
  return acc;
}, {});

const initialState: JourneyState = {
  selectedChapterIds: [],
  cartLineItems: [],
  roiInputs: defaultRoiInputs,
  currentChapterIndex: 0,
  selectedPackage: undefined,
  missionLog: [],
};

export type JourneyAction =
  | { type: 'ADD_CHAPTER'; chapter: ChapterConfig }
  | { type: 'REMOVE_CHAPTER'; chapterId: string }
  | { type: 'SET_CHAPTER_INDEX'; index: number }
  | { type: 'SET_ROI_INPUT'; sliderId: string; value: number }
  | { type: 'SET_ROI_INPUTS'; values: Record<string, number> }
  | { type: 'SELECT_PACKAGE'; packageConfig: PackageConfig }
  | { type: 'LOG_EVENT'; event: JourneyEvent };

function journeyReducer(state: JourneyState, action: JourneyAction): JourneyState {
  switch (action.type) {
    case 'ADD_CHAPTER': {
      if (state.selectedChapterIds.includes(action.chapter.id)) return state;
      const lineItem: CartLineItem = {
        chapterId: action.chapter.id,
        title: action.chapter.title,
        costUSD: action.chapter.pricing.costUSD,
        savings: action.chapter.savings,
      };
      return {
        ...state,
        selectedChapterIds: [...state.selectedChapterIds, action.chapter.id],
        cartLineItems: [...state.cartLineItems, lineItem],
      };
    }
    case 'REMOVE_CHAPTER': {
      return {
        ...state,
        selectedChapterIds: state.selectedChapterIds.filter((id) => id !== action.chapterId),
        cartLineItems: state.cartLineItems.filter((item) => item.chapterId !== action.chapterId),
      };
    }
    case 'SET_CHAPTER_INDEX':
      return { ...state, currentChapterIndex: action.index };
    case 'SET_ROI_INPUT':
      return { ...state, roiInputs: { ...state.roiInputs, [action.sliderId]: action.value } };
    case 'SET_ROI_INPUTS':
      return { ...state, roiInputs: { ...state.roiInputs, ...action.values } };
    case 'SELECT_PACKAGE':
      return { ...state, selectedPackage: action.packageConfig };
    case 'LOG_EVENT': {
      const nextLog = [...state.missionLog, action.event].slice(-50);
      return { ...state, missionLog: nextLog };
    }
    default:
      return state;
  }
}

const JourneyContext = createContext<{ state: JourneyState; dispatch: React.Dispatch<JourneyAction> } | undefined>(undefined);

const STORAGE_KEY = 'automation-journey-state';

export const JourneyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(journeyReducer, initialState, (base) => {
    if (typeof window === 'undefined') return base;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as JourneyState;
        return { ...base, ...parsed };
      }
    } catch (error) {
      console.error('Failed to hydrate state', error);
    }
    return base;
  });

  useEffect(() => {
    const handle = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, 200);
    return () => clearTimeout(handle);
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>;
};

export const useJourney = () => {
  const ctx = useContext(JourneyContext);
  if (!ctx) throw new Error('JourneyContext missing');
  return ctx;
};
