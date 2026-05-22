import React from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertCircle, ShieldAlert, HeartPulse, Brain, AudioWaveform } from 'lucide-react';

const DiseaseInfoSection = () => {
  const symptoms = [
    { icon: <Activity className="w-6 h-6 text-pink-400" />, title: "Tremors", desc: "Involuntary shaking, often beginning in a hand or fingers." },
    { icon: <ShieldAlert className="w-6 h-6 text-purple-400" />, title: "Slowed Movement", desc: "Bradykinesia, making simple tasks difficult and time-consuming." },
    { icon: <AudioWaveform className="w-6 h-6 text-blue-400" />, title: "Voice Changes", desc: "Speech may become soft, rapid, slurred, or hesitant." },
    { icon: <HeartPulse className="w-6 h-6 text-red-400" />, title: "Muscle Stiffness", desc: "Rigidity in any part of the body, limiting range of motion." },
  ];

  return (
    <div id="about" className="py-20 bg-navy-900/50 border-y border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Understanding Parkinson's</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A progressive nervous system disorder that affects movement. Symptoms start gradually, sometimes starting with a barely noticeable tremor in just one hand.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {symptoms.map((symptom, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 text-center hover:border-accent-purple/50 transition-colors flex flex-col items-center"
            >
              <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-navy-900 border border-glass-border mb-6">
                {symptom.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{symptom.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{symptom.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 glass-card p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/10 blur-[80px] rounded-full pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3 flex justify-center">
              <div className="w-40 h-40 rounded-full bg-navy-900 flex items-center justify-center border border-accent-neon/30 glow-effect shadow-2xl">
                <Brain className="w-20 h-20 text-accent-neon" />
              </div>
            </div>
            <div className="md:w-2/3 text-center md:text-left">
              <h3 className="text-3xl font-bold mb-6">Why Early Detection Matters</h3>
              <p className="text-slate-300 mb-6 text-lg leading-relaxed">
                While there is currently no cure for Parkinson's disease, early diagnosis is crucial. It allows for prompt intervention, leading to better management of symptoms and a significantly improved quality of life.
              </p>
              <ul className="space-y-4 text-slate-300 text-base inline-block text-left">
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-accent-neon shadow-[0_0_8px_rgba(14,165,233,0.8)]"></div> Allows for earlier treatment planning</li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-accent-neon shadow-[0_0_8px_rgba(14,165,233,0.8)]"></div> Helps slow disease progression management</li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-accent-neon shadow-[0_0_8px_rgba(14,165,233,0.8)]"></div> Provides crucial data for neurologists</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseInfoSection;
