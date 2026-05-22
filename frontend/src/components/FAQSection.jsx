import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQSection = () => {
  const faqs = [
    {
      question: "What causes Parkinson's disease?",
      answer: "Parkinson's disease is primarily caused by the progressive loss of dopamine-producing neurons in a specific area of the brain called the substantia nigra. The exact cause of this neurodegeneration is unknown, but it's believed to involve a combination of genetic and environmental factors."
    },
    {
      question: "Can AI diagnose Parkinson's accurately?",
      answer: "AI and Machine Learning models, like our SVM implementation, can detect patterns in vocal biomarkers with high accuracy (over 85-90%). However, AI is an assistive screening tool, not a definitive diagnostic test. A clinical diagnosis by a neurologist is always required."
    },
    {
      question: "Are voice changes an early symptom?",
      answer: "Yes. Vocal changes (hypokinesia of speech) are often among the earliest motor symptoms of Parkinson's. The voice may become softer, breathless, less expressive, or exhibit micro-tremors (measured via Pitch Period Entropy and fundamental frequency variations) long before noticeable hand tremors occur."
    },
    {
      question: "Is this a replacement for medical diagnosis?",
      answer: "No. This system is intended for educational, research, and early screening purposes only. It should never replace a professional medical diagnosis, clinical evaluation, or doctor's advice."
    }
  ];

  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div id="faq" className="py-20 bg-navy-900 border-t border-glass-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-400">Learn more about the disease and how our AI detection system works.</p>
        </div>

        <div className="flex flex-col gap-6">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`glass-card overflow-hidden transition-colors ${openIndex === index ? 'border-accent-neon/50 bg-navy-800/60' : 'hover:bg-navy-800/40'}`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-semibold text-slate-200">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-accent-neon' : ''}`} />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-slate-400 text-sm leading-relaxed border-t border-glass-border pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
