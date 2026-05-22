import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, BrainCircuit } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-purple/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-neon/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-accent-neon/30 text-accent-neon text-sm font-medium">
            <BrainCircuit className="w-4 h-4" />
            <span>Advanced AI Diagnostics Platform</span>
          </div>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
        >
          AI-Powered <br className="hidden md:block" />
          <span className="text-gradient">Parkinson's Detection</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-10"
        >
          Early neurological screening using advanced Machine Learning and vocal biomarker analysis. Assisting neurologists with precise, real-time insights.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <a
            href="#detection"
            className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-accent-blue hover:bg-accent-neon transition-colors glow-effect"
          >
            Start Analysis
            <ChevronRight className="ml-2 -mr-1 w-5 h-5" />
          </a>
          <a
            href="#about"
            className="inline-flex justify-center items-center px-8 py-4 border border-glass-border text-base font-medium rounded-xl text-slate-300 bg-navy-800/50 hover:bg-navy-800 transition-colors backdrop-blur-md"
          >
            Learn About Parkinson's
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
