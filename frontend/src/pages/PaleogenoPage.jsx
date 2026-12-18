// src/pages/PaleogenoPage.jsx
import React from 'react';
import { useUser } from '../context/useUser';
import { useTranslation } from '../hooks/useTranslation';
import EraCard from '../components/EraCard';
import { motion } from 'framer-motion';

const PaleogenoPage = () => {
  const { theme } = useUser();
  const { tSection } = useTranslation();
  const ep = tSection('eraPage');
  const periodNames = tSection('periodNames');
  const eraNames = tSection('eraNames');
  const isLight = theme === 'light';

  const periodos = [
    { id: 'paleoceno', name: periodNames['Paleoceno'].toUpperCase(), age: '66 – 56 Ma', image: 'https://eltamiz.com/elcedazo/wp-content/uploads/2013/11/bosque-del-paleoceno.jpg', desc: ep.paleogeno?.paleoceno?.desc },
    { id: 'eoceno',    name: periodNames['Eoceno'].toUpperCase(),    age: '56 – 34 Ma', image: 'https://www.lifeder.com/wp-content/uploads/2019/01/Eoceno.jpg', desc: ep.paleogeno?.eoceno?.desc },
    { id: 'oligoceno', name: periodNames['Oligoceno'].toUpperCase(), age: '34 – 23 Ma', image: 'https://i.pinimg.com/736x/97/af/53/97af53e9b6ba8d39d281a4f80e746f0f.jpg', desc: ep.paleogeno?.oligoceno?.desc },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
      className={`min-h-screen px-4 py-12 relative isolate transition-colors duration-500 ${isLight ? 'bg-[#f5f2ed]' : 'bg-[#1d1914]'}`}
    >
      <div className="max-w-[1400px] mx-auto mb-16">
        <button onClick={() => window.history.back()}
          className="text-amber-500/60 hover:text-amber-600 font-mono text-xs uppercase tracking-[0.3em] mb-8 transition-colors flex items-center gap-2 group">
          <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span> {ep.backToEras}
        </button>
        <h1 className={`text-5xl md:text-7xl font-black tracking-tighter italic leading-none transition-colors ${isLight ? 'text-stone-900' : 'text-white'}`}>
          {ep.epochsOf} <span className="text-amber-600">{eraNames['Paleógeno'].toUpperCase()}</span>
        </h1>
        <div className="flex items-center gap-4 mt-4">
          <div className="h-0.5 w-12 bg-amber-600"></div>
          <p className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors ${isLight ? 'text-stone-500' : 'text-slate-500'}`}>
            // {ep.paleogeno?.subtitle}
          </p>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {periodos.map((p) => (
          <EraCard key={p.id} id={`cenozoico/paleogeno/${p.id}`} name={p.name} age={p.age} image={p.image}>{p.desc}</EraCard>
        ))}
      </div>
    </motion.div>
  );
};

export default PaleogenoPage;
