import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

const PredictionResults = ({ result }) => {
  return (
    <div className="h-full">
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full min-h-[400px] glass-card flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-navy-900 border border-glass-border flex items-center justify-center mb-6">
              <span className="text-3xl">🤖</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Awaiting Data</h3>
            <p className="text-slate-400">Enter vocal biomarkers and run the analysis to view prediction results and insights.</p>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`h-full glass-card overflow-hidden relative ${
              result.is_parkinsons ? 'border-pink-500/50 shadow-[0_0_30px_rgba(236,72,153,0.15)]' : 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.15)]'
            }`}
          >
            {/* Colored header glow */}
            <div className={`absolute top-0 left-0 w-full h-1 ${result.is_parkinsons ? 'bg-gradient-to-r from-pink-500 to-red-500' : 'bg-gradient-to-r from-emerald-400 to-teal-500'}`}></div>
            
            <div className="p-8">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-200 mb-1">Diagnostic Assessment</h3>
                  <p className="text-sm text-slate-400">Based on SVM (RBF Kernel) Model</p>
                </div>
                {result.is_parkinsons ? (
                  <div className="p-3 bg-pink-500/20 rounded-xl text-pink-400">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                ) : (
                  <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                )}
              </div>

              <div className="flex justify-center mb-8 relative">
                {/* Custom SVG Radial Progress */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-navy-900" />
                    <motion.circle 
                      initial={{ strokeDasharray: "0 1000" }}
                      animate={{ strokeDasharray: `${result.confidence * 5.02} 1000` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      cx="96" cy="96" r="80" 
                      stroke="currentColor" 
                      strokeWidth="8" 
                      fill="transparent" 
                      strokeLinecap="round"
                      className={result.is_parkinsons ? 'text-pink-500' : 'text-emerald-500'} 
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-extrabold">{result.confidence}%</span>
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-widest mt-1">Confidence</span>
                  </div>
                </div>
              </div>

              <div className="text-center mb-8">
                <h4 className={`text-2xl font-bold mb-2 ${result.is_parkinsons ? 'text-pink-400' : 'text-emerald-400'}`}>
                  {result.is_parkinsons ? 'High Risk Detected' : 'Healthy Range Detected'}
                </h4>
                <p className="text-slate-300 text-sm">
                  {result.is_parkinsons 
                    ? "The vocal biomarkers align significantly with patterns found in Parkinson's patients."
                    : "The vocal biomarkers show no significant correlation with Parkinson's disease patterns."}
                </p>
              </div>

              <div className="bg-navy-900/50 rounded-xl p-5 border border-glass-border">
                <h5 className="font-semibold text-sm text-slate-200 mb-2 uppercase tracking-wide">Recommended Next Step</h5>
                <p className="text-sm text-slate-400 mb-4">
                  {result.is_parkinsons 
                    ? "Please consult a neurologist for a comprehensive clinical evaluation. Early diagnosis improves treatment efficacy."
                    : "Maintain routine health check-ups. Consult a physician if you experience any unusual neurological symptoms."}
                </p>
                <button className="text-sm font-medium text-accent-neon hover:text-white flex items-center gap-1 transition-colors">
                  View Detailed Report <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PredictionResults;
