"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import UniversalWebsiteEngine, { WebsiteData } from './UniversalWebsiteEngine';
import { supabase } from './supabaseClient';

// ==========================================
// Elegant Loader
// ==========================================
const ElegantLoader = () => {
  const [statusText, setStatusText] = useState("Initializing...");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const messages = [
      "Analyzing Brand Identity...",
      "Harmonizing Color Palette...",
      "Structuring Layout...",
      "Polishing Typography...",
      "Finalizing Experience..."
    ];
    
    let step = 0;
    const interval = setInterval(() => {
      if (step < messages.length) {
        setStatusText(messages[step]);
        step++;
      }
    }, 600);

    const timer = setInterval(() => {
      setProgress((old) => {
        if (old >= 100) {
          clearInterval(timer);
          return 100;
        }
        return old + 1;
      });
    }, 30);

    return () => {
      clearInterval(interval);
      clearInterval(timer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      className="fixed inset-0 z-[100] bg-[#F9F7F2] flex flex-col items-center justify-center font-serif text-[#5A5243]"
    >
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <div className="relative z-10 w-full max-w-sm px-8 text-center">
        <div className="mb-16 flex justify-center relative">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute border border-[#D4AF37]/30 rounded-full"
              style={{ width: 60, height: 60 }}
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeInOut"
              }}
            />
          ))}
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#E5D1A3] to-[#B89E78] shadow-lg shadow-[#D4AF37]/20"
          />
        </div>

        <div className="h-10 flex items-center justify-center overflow-hidden mb-6">
          <AnimatePresence mode='wait'>
            <motion.p
              key={statusText}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm tracking-[0.2em] font-medium text-[#8C857B] uppercase"
            >
              {statusText}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="w-full h-[2px] bg-[#EBE5D5] relative overflow-hidden rounded-full">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-[#B89E78]"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <p className="mt-3 text-[10px] text-[#A8A095] tracking-widest font-sans">
          {progress}%
        </p>
      </div>
    </motion.div>
  );
};

// ==========================================
// Main Page
// ==========================================
export default function Page() {
  const [jsonInput, setJsonInput] = useState('');
  const [siteData, setSiteData] = useState<WebsiteData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const handleGenerate = async () => {
    try {
      if (!jsonInput.trim()) return;
      const parsed = JSON.parse(jsonInput);
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 3500));
      setSiteData(parsed);
      setIsLoading(false);
    } catch (e) {
      alert("JSON Error");
      setIsLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!siteData) return;
    setIsPublishing(true);
    const slug = `site-${Date.now()}`; 

    try {
      const { error } = await supabase
        .from('websites')
        .insert({
          slug: slug,
          name: siteData.meta.title || 'Untitled Site',
          content: siteData
        });

      if (error) throw error;
      alert(`✅ 保存完了: ${slug}`);
    } catch (error: any) {
      console.error(error);
      alert(`❌ 保存エラー: ${error.message}`);
    } finally {
      setIsPublishing(false);
    }
  };

  const handleReset = () => {
    setSiteData(null);
    setIsLoading(false);
  }

  return (
    <>
      <AnimatePresence>
        {isLoading && <ElegantLoader />}
      </AnimatePresence>

      {siteData ? (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay: 0.5, duration: 1.5}}>
          <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3 items-end">
            <button 
              onClick={handlePublish}
              disabled={isPublishing}
              className="bg-[#C5A059] text-white px-8 py-3 rounded-full shadow-2xl font-serif hover:scale-105 transition-transform flex items-center gap-2 text-xs tracking-[0.2em] uppercase disabled:opacity-70"
            >
              {isPublishing ? "Saving..." : "☁️ Save to Cloud"}
            </button>

            <button 
              onClick={handleReset}
              className="bg-[#4A4036] text-[#F9F7F2] px-8 py-3 rounded-full shadow-2xl font-serif hover:scale-105 transition-transform flex items-center gap-2 text-xs tracking-[0.2em] uppercase border border-[#6B5D4D]"
            >
              <span>↺</span> Re-Create
            </button>
          </div>

          <UniversalWebsiteEngine data={siteData} />
        </motion.div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#F9F7F2] text-[#4A4036] p-6 font-sans">
          <div className="w-full max-w-3xl space-y-10">
            <div className="text-center space-y-4">
              <div className="inline-block w-12 h-[1px] bg-[#B89E78] mb-4"></div>
              <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-wide text-[#3E362E]">
                AI Architect
              </h1>
              <p className="text-[#8C857B] text-xs tracking-[0.3em] uppercase">
                Database Connected
              </p>
            </div>
            
            <div className="bg-white p-2 rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-[#EBE5D5]">
              <div className="relative">
                <textarea 
                  className="w-full h-80 p-8 rounded-lg bg-white text-[#5A5243] focus:outline-none font-mono text-xs resize-none leading-relaxed placeholder-[#D1CDC7]"
                  placeholder='// Paste your JSON configuration here...'
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  spellCheck={false}
                />
                <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-[#D4AF37] opacity-50"></div>
                <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-[#D4AF37] opacity-50"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-[#D4AF37] opacity-50"></div>
                <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-[#D4AF37] opacity-50"></div>
              </div>
            </div>
            
            <div className="text-center">
              <button 
                onClick={handleGenerate}
                disabled={!jsonInput || isLoading}
                className="group relative px-12 py-4 bg-[#4A4036] text-[#F9F7F2] rounded-sm font-serif text-sm tracking-[0.2em] hover:bg-[#3E362E] transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:-translate-y-1 overflow-hidden"
              >
                <span className="relative z-10">GENERATE WEBSITE</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </button>
              <p className="mt-6 text-[10px] text-[#B0A89C] tracking-widest">
                POWERED BY GENERATIVE ENGINE
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}