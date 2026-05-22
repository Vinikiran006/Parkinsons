import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Database, Layers, Brain, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ModelDashboard = () => {
  const [activeTab, setActiveTab] = useState('metrics');

  const modelMetrics = [
    { name: 'SVM (RBF)', accuracy: 88, recall: 94, precision: 86, f1: 90 },
    { name: 'Random Forest', accuracy: 85, recall: 82, precision: 89, f1: 85 },
    { name: 'Gradient Boosting', accuracy: 86, recall: 85, precision: 88, f1: 86 },
  ];

  return (
    <div id="dashboard" className="py-20 bg-navy-900 border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">ML Model Analytics Dashboard</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Deep dive into our model's performance, dataset statistics, and feature importance. We optimize for Recall to minimize False Negatives.</p>
        </div>

        {/* Dataset Stats Mini Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
            <Database className="w-6 h-6 text-accent-neon mb-2" />
            <span className="text-2xl font-bold">195</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider">Total Patients</span>
          </div>
          <div className="glass-card p-4 flex flex-col items-center justify-center text-center">
            <Layers className="w-6 h-6 text-accent-purple mb-2" />
            <span className="text-2xl font-bold">22</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider">Features Extracted</span>
          </div>
          <div className="glass-card p-4 flex flex-col items-center justify-center text-center">
            <BarChart3 className="w-6 h-6 text-emerald-400 mb-2" />
            <span className="text-2xl font-bold">75/25</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider">PD vs Healthy Ratio</span>
          </div>
          <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
            <Brain className="w-8 h-8 text-pink-400 mb-3" />
            <span className="text-3xl font-bold">80/20</span>
            <span className="text-sm text-slate-400 uppercase tracking-wider mt-1">Train/Test Split</span>
          </div>
        </div>

        {/* Custom Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button onClick={() => setActiveTab('metrics')} className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'metrics' ? 'bg-accent-blue text-white' : 'glass-card hover:bg-white/5'}`}>Model Comparison</button>
          <button onClick={() => setActiveTab('roc')} className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'roc' ? 'bg-accent-blue text-white' : 'glass-card hover:bg-white/5'}`}>ROC Curve</button>
          <button onClick={() => setActiveTab('confusion')} className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'confusion' ? 'bg-accent-blue text-white' : 'glass-card hover:bg-white/5'}`}>Confusion Matrices</button>
          <button onClick={() => setActiveTab('importance')} className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'importance' ? 'bg-accent-blue text-white' : 'glass-card hover:bg-white/5'}`}>Feature Importance</button>
          <button onClick={() => setActiveTab('heatmap')} className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'heatmap' ? 'bg-accent-blue text-white' : 'glass-card hover:bg-white/5'}`}>Correlation Heatmap</button>
        </div>

        <div className="glass-card p-8 min-h-[500px] flex items-center justify-center relative overflow-hidden">
          
          {activeTab === 'metrics' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full h-full flex flex-col">
              <h3 className="text-xl font-bold mb-6 text-center">Model Performance Metrics (%)</h3>
              <div className="flex-grow w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modelMetrics} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" domain={[50, 100]} />
                    <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }} />
                    <Legend />
                    <Bar dataKey="accuracy" fill="#3b82f6" name="Accuracy" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="recall" fill="#ec4899" name="Recall (Sensitivity)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="precision" fill="#10b981" name="Precision" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="f1" fill="#8b5cf6" name="F1-Score" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 p-4 bg-pink-500/10 border border-pink-500/20 rounded-xl flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-pink-100">
                  <strong>Why SVM is Preferred:</strong> Notice how the SVM (RBF) model has the highest <strong>Recall</strong> (94%). In medical diagnostics, a False Negative (missing the disease) is much more dangerous than a False Positive. SVM handles the non-linear high-dimensional vocal features best, ensuring we detect as many true cases as possible.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'roc' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col items-center">
              <h3 className="text-xl font-bold mb-6 text-center">Receiver Operating Characteristic (ROC) Curves</h3>
              <div className="bg-slate-50 p-4 rounded-2xl shadow-2xl border border-glass-border">
                <img src="/images/roc_curve.png" alt="ROC Curve" className="max-h-[500px] object-contain rounded-xl" />
              </div>
            </motion.div>
          )}

          {activeTab === 'confusion' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col items-center">
              <h3 className="text-xl font-bold mb-6 text-center">Confusion Matrices Overview</h3>
              <div className="bg-slate-50 p-4 rounded-2xl shadow-2xl border border-glass-border w-full">
                <img src="/images/confusion_matrices.png" alt="Confusion Matrices" className="max-h-[350px] w-full object-contain rounded-xl" />
              </div>
            </motion.div>
          )}

          {activeTab === 'importance' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col items-center">
              <h3 className="text-xl font-bold mb-6 text-center">Top 10 Feature Importances (Random Forest)</h3>
              <div className="bg-slate-50 p-4 rounded-2xl shadow-2xl border border-glass-border">
                <img src="/images/rf_feature_importance.png" alt="Feature Importance" className="max-h-[500px] object-contain rounded-xl" />
              </div>
              <div className="mt-6 p-4 bg-accent-blue/10 border border-accent-blue/20 rounded-xl max-w-3xl text-sm text-slate-300">
                <strong>Insight:</strong> <code>PPE</code> (Pitch Period Entropy) contributes heavily because Parkinson's affects voice entropy and frequency stability. Variables like <code>spread1</code> and <code>spread2</code> measure non-linear fundamental frequency variations, which are critical biomarkers for vocal cord rigidity.
              </div>
            </motion.div>
          )}

          {activeTab === 'heatmap' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col items-center">
              <h3 className="text-xl font-bold mb-6 text-center">Feature Correlation Heatmap</h3>
              <div className="relative group w-full flex justify-center">
                <div className="bg-slate-50 p-4 rounded-2xl shadow-2xl border border-glass-border transition-transform duration-500 group-hover:scale-[1.02]">
                  <img src="/images/correlation_heatmap.png" alt="Correlation Heatmap" className="max-h-[500px] object-contain rounded-xl" />
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-400">Red regions indicate highly correlated vocal biomarkers. We use dimensionality reduction and robust models like SVM to handle this multicollinearity.</p>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ModelDashboard;
