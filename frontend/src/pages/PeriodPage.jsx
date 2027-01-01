// src/pages/PeriodPage.jsx
import React from 'react';
import { useUser } from '../context/useUser';
import { useTranslation } from '../hooks/useTranslation';
import DinoCard from '../components/DinoCard';
import { motion } from 'framer-motion';
import LandscapeSection from '../components/LandscapeSection';
import PeriodStory from '../components/PeriodStory';

const PeriodPage = ({ data, period, accentColor = "text-amber-600", accentHex = "#d97706" }) => {
  const { theme } = useUser();
  const { tSection } = useTranslation();
  const ep = tSection('eraPage');
  const isLight = theme === 'light';

  const title = tSection('periodNames')[period];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`min-h-screen px-4 py-12 relative isolate transition-colors duration-500 ${
        isLight ? 'bg-[#f5f2ed]' : 'bg-[#1d1914]'
      }`}
    >
      <div className="max-w-[1720px] mx-auto mb-16">
        <button
          onClick={() => window.history.back()}
          className="font-mono text-xs uppercase tracking-[0.3em] mb-8 transition-colors flex items-center gap-2 group"
          style={{ color: `${accentHex}cc` }}
          onMouseEnter={e => e.currentTarget.style.color = accentHex}
          onMouseLeave={e => e.currentTarget.style.color = `${accentHex}cc`}
        >
          <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span> {ep.backToPeriods}
        </button>

        <h1 className={`text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none transition-colors ${isLight ? 'text-stone-900' : 'text-white'}`}>
          <span className={`block text-xl md:text-2xl not-italic tracking-[0.3em] mb-2 ${isLight ? 'text-stone-400' : 'text-stone-500'}`}>{ep.recordsOf}</span>
          <span className={`font-black ${accentColor}`}>{title}</span>
        </h1>

        <div className="flex items-center gap-4 mt-4">
          <div className="h-0.5 w-12" style={{ backgroundColor: accentHex }}></div>
          <p className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors ${isLight ? 'text-stone-500' : 'text-slate-500'}`}>
            // {ep.classifiedAnimals}: {data.length} ({ep.wip})
          </p>
        </div>
      </div>

      {/* Paisaje y vegetación del período (v0.13, data/landscapes.js) */}
      <div className="max-w-[1720px] mx-auto mb-12">
        <LandscapeSection period={period} accentHex={accentHex} />
        <PeriodStory period={period} title={title} accentHex={accentHex} className="mt-4" />
      </div>

      <div className="max-w-[1720px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {data.map((dino) => (
          <DinoCard key={dino.id} dino={dino} />
        ))}
      </div>
    </motion.div>
  );
};

export default PeriodPage;