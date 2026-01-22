
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BreathPhase } from '../types';
import { BREATH_CONFIG } from '../constants';

interface BreathingCircleProps {
  isSilent: boolean;
}

const BreathingCircle: React.FC<BreathingCircleProps> = ({ isSilent }) => {
  const [phase, setPhase] = useState<BreathPhase>(BreathPhase.INHALE);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const cycle = () => {
      setPhase(BreathPhase.INHALE);
      timeout = setTimeout(() => {
        setPhase(BreathPhase.HOLD);
        timeout = setTimeout(() => {
          setPhase(BreathPhase.EXHALE);
          timeout = setTimeout(cycle, BREATH_CONFIG.EXHALE_DURATION);
        }, BREATH_CONFIG.HOLD_DURATION);
      }, BREATH_CONFIG.INHALE_DURATION);
    };

    cycle();
    return () => clearTimeout(timeout);
  }, []);

  const getScale = () => {
    switch (phase) {
      case BreathPhase.INHALE: return 1.5;
      case BreathPhase.HOLD: return 1.5;
      case BreathPhase.EXHALE: return 1;
    }
  };

  const getDuration = () => {
    switch (phase) {
      case BreathPhase.INHALE: return BREATH_CONFIG.INHALE_DURATION / 1000;
      case BreathPhase.HOLD: return BREATH_CONFIG.HOLD_DURATION / 1000;
      case BreathPhase.EXHALE: return BREATH_CONFIG.EXHALE_DURATION / 1000;
    }
  };

  const getLabel = () => {
    if (isSilent) return "";
    switch (phase) {
      case BreathPhase.INHALE: return "Inhala";
      case BreathPhase.HOLD: return "Sostén";
      case BreathPhase.EXHALE: return "Suelta";
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Decorative Outer Rings */}
      <motion.div
        animate={{ scale: getScale(), opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: getDuration(), ease: "easeInOut" }}
        className="absolute w-80 h-80 rounded-full border-2 border-pink-200"
      />
      <motion.div
        animate={{ scale: getScale() * 0.85, opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: getDuration(), ease: "easeInOut" }}
        className="absolute w-80 h-80 rounded-full border border-pink-100"
      />

      {/* Main Breathing Element */}
      <motion.div
        animate={{ scale: getScale() }}
        transition={{ duration: getDuration(), ease: "easeInOut" }}
        className="w-48 h-48 rounded-full bg-gradient-to-br from-pink-100 to-pink-300 shadow-xl flex items-center justify-center animate-soft-glow relative"
      >
        {/* Inner Organic Flower-like detail */}
        <div className="absolute inset-4 rounded-full border border-white/50 border-dashed" />
        
        <AnimatePresence mode="wait">
          {!isSilent && (
            <motion.span
              key={phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-serif text-pink-800 text-xl italic"
            >
              {getLabel()}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Breathing Guidance Text Below */}
      {!isSilent && (
        <motion.p
          animate={{ opacity: phase === BreathPhase.HOLD ? 0.4 : 1 }}
          className="mt-12 font-sans text-xs tracking-[0.2em] uppercase text-pink-400 font-medium"
        >
          {phase === BreathPhase.INHALE && "Expandiendo tu calma"}
          {phase === BreathPhase.HOLD && "Habitando el momento"}
          {phase === BreathPhase.EXHALE && "Liberando tensiones"}
        </motion.p>
      )}
    </div>
  );
};

export default BreathingCircle;
