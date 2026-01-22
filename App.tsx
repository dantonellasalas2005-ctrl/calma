
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Volume2, Wind, Sparkles, X, ChevronRight, Play } from 'lucide-react';
import { AppState, SoundEnvironment } from './types';
import { SOUND_ENVIRONMENTS, COLORS } from './constants';
import { audioService } from './services/audioService';
import BreathingCircle from './components/BreathingCircle';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.WELCOME);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [currentEnv, setCurrentEnv] = useState<SoundEnvironment>(SOUND_ENVIRONMENTS[0]);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (state !== AppState.WELCOME && !isMuted) {
      audioService.start(currentEnv.type);
      audioService.setVolume(volume);
    } else {
      audioService.stop();
    }
  }, [state, currentEnv, isMuted]);

  useEffect(() => {
    audioService.setVolume(volume);
  }, [volume]);

  const handleStart = () => {
    setState(AppState.BREATHING);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF9F9] bg-pattern flex flex-center justify-center relative overflow-hidden font-sans text-stone-700">
      
      {/* Decorative Frames */}
      <div className="fixed inset-4 border border-pink-100 pointer-events-none rounded-3xl" />
      <div className="fixed inset-8 border-[0.5px] border-pink-200 pointer-events-none rounded-2xl opacity-50" />
      
      {/* Floating Sparkles for Atmosphere */}
      <div className="fixed top-20 left-20 text-pink-200 animate-pulse"><Sparkles size={24} /></div>
      <div className="fixed bottom-20 right-20 text-pink-200 animate-pulse delay-700"><Heart size={20} /></div>

      <AnimatePresence mode="wait">
        {state === AppState.WELCOME && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="z-10 flex flex-col items-center justify-center max-w-lg p-12 text-center bg-white/40 backdrop-blur-sm rounded-[3rem] shadow-sm border border-pink-50"
          >
            <h2 className="font-script text-pink-400 text-4xl mb-4">Bienvenida a tu refugio</h2>
            <h1 className="font-serif text-pink-800 text-5xl md:text-6xl mb-8 leading-tight">
              Sinfonía <br /> de Calma
            </h1>
            <p className="font-sans text-stone-500 mb-12 leading-relaxed text-sm tracking-wide">
              Un espacio delicado para reconectar con tu esencia a través del aire. 
              Sin prisas, solo tú y el ritmo suave de tu ser.
            </p>
            
            <button
              onClick={handleStart}
              className="group relative flex items-center justify-center gap-3 px-12 py-5 bg-pink-100 hover:bg-pink-200 text-pink-800 font-serif text-xl rounded-full transition-all duration-500 shadow-md hover:shadow-lg overflow-hidden"
            >
              <span className="relative z-10">Comenzar</span>
              <Play size={18} className="relative z-10 text-pink-600 fill-pink-600" />
              <motion.div 
                className="absolute inset-0 bg-pink-300/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
              />
            </button>
            
            <div className="mt-8 flex items-center gap-2 text-stone-400 text-xs uppercase tracking-tighter">
              <Wind size={14} />
              Inhala paz • Exhala ruido
            </div>
          </motion.div>
        )}

        {state !== AppState.WELCOME && (
          <motion.div
            key="experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col items-center justify-center"
          >
            {/* Main Content Area */}
            <div className="flex-1 flex items-center justify-center">
              <BreathingCircle isSilent={state === AppState.MEDITATION} />
            </div>

            {/* Top Navigation / Controls */}
            <div className="fixed top-12 left-0 right-0 px-8 flex justify-between items-center pointer-events-none">
              <button 
                onClick={() => setState(AppState.WELCOME)}
                className="pointer-events-auto p-4 hover:scale-110 transition-transform text-pink-300"
              >
                <X size={24} />
              </button>
              
              <div className="flex flex-col items-center pointer-events-none">
                <h3 className="font-serif italic text-pink-800 text-lg">
                  {state === AppState.BREATHING ? "Respiración Guiada" : "Meditación Silenciosa"}
                </h3>
                <div className="w-12 h-[1px] bg-pink-200 mt-2" />
              </div>

              <div className="flex gap-4 pointer-events-auto">
                <button 
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-4 bg-white/50 backdrop-blur rounded-full text-pink-400 hover:text-pink-600 transition-colors shadow-sm"
                >
                  <Music size={20} />
                </button>
              </div>
            </div>

            {/* Bottom State Switcher */}
            <div className="fixed bottom-12 left-0 right-0 flex justify-center px-8">
              <div className="bg-white/60 backdrop-blur-md p-1 rounded-full border border-pink-100 flex gap-2 shadow-sm">
                <button
                  onClick={() => setState(AppState.BREATHING)}
                  className={`px-8 py-3 rounded-full text-sm font-sans font-medium transition-all ${
                    state === AppState.BREATHING ? 'bg-pink-200 text-pink-800' : 'text-stone-400 hover:text-pink-400'
                  }`}
                >
                  Respiración
                </button>
                <button
                  onClick={() => setState(AppState.MEDITATION)}
                  className={`px-8 py-3 rounded-full text-sm font-sans font-medium transition-all ${
                    state === AppState.MEDITATION ? 'bg-pink-200 text-pink-800' : 'text-stone-400 hover:text-pink-400'
                  }`}
                >
                  Silencio
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Overlay */}
      <AnimatePresence>
        {showSettings && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
              className="fixed inset-0 bg-stone-900/10 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white z-50 shadow-2xl p-10 flex flex-col border-l border-pink-50"
            >
              <div className="flex justify-between items-center mb-12">
                <h4 className="font-serif text-2xl text-pink-800">Atmósfera</h4>
                <button onClick={() => setShowSettings(false)} className="text-stone-300 hover:text-stone-500">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-10">
                {/* Volume Section */}
                <div>
                  <div className="flex justify-between text-xs font-sans text-stone-400 uppercase tracking-widest mb-4">
                    <span>Volumen</span>
                    <button onClick={toggleMute} className="text-pink-400">
                      {isMuted ? 'Silenciado' : <Volume2 size={16} />}
                    </button>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-full h-1 bg-pink-50 rounded-lg appearance-none cursor-pointer accent-pink-300"
                  />
                </div>

                {/* Environments Section */}
                <div>
                  <span className="text-xs font-sans text-stone-400 uppercase tracking-widest block mb-4">Paisajes Sonoros</span>
                  <div className="grid grid-cols-1 gap-4">
                    {SOUND_ENVIRONMENTS.map(env => (
                      <button
                        key={env.id}
                        onClick={() => setCurrentEnv(env)}
                        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                          currentEnv.id === env.id 
                            ? 'border-pink-300 bg-pink-50 text-pink-800' 
                            : 'border-stone-100 hover:bg-stone-50 text-stone-500'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-full" style={{ backgroundColor: env.color }} />
                        <span className="font-sans text-sm font-medium">{env.name}</span>
                        {currentEnv.id === env.id && <ChevronRight size={16} className="ml-auto" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto text-center pt-8 border-t border-pink-50">
                <p className="font-script text-pink-300 text-2xl">Relájate y fluye</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Decorative Elements */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none">
        <svg width="400" height="100" viewBox="0 0 400 100">
          <path d="M0,50 Q100,0 200,50 T400,50" fill="none" stroke="#F9A8D4" strokeWidth="0.5" />
        </svg>
      </div>
    </div>
  );
};

export default App;
