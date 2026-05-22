import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Stethoscope, RefreshCw, Upload, AlertCircle, Sparkles } from 'lucide-react';

const DetectionForm = ({ onPrediction }) => {
  const [features, setFeatures] = useState([]);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch feature definitions from backend
    fetch('http://127.0.0.1:5000/api/features')
      .then(res => res.json())
      .then(data => {
        setFeatures(data.features);
        const initialData = {};
        data.features.forEach(f => initialData[f.id] = '');
        setFormData(initialData);
      })
      .catch(err => {
        console.error("Failed to load features", err);
        setError("Failed to connect to the backend API.");
      });
  }, []);

  const handleChange = (e, id) => {
    setFormData({ ...formData, [id]: e.target.value });
  };

  const handleRandomizeAndPredict = async () => {
    if (features.length === 0) return;
    
    // Realistic clinical ranges for generating plausible random vocal biomarkers
    const ranges = {
      'PPE': [0.04, 0.45],
      'spread1': [-8.0, -2.0],
      'MDVP:Fo(Hz)': [80, 260],
      'spread2': [0.006, 0.45],
      'MDVP:Flo(Hz)': [65, 240]
    };

    const randomizedData = {};
    features.forEach(f => {
      const [min, max] = ranges[f.id] || [0, 1];
      const val = min + Math.random() * (max - min);
      randomizedData[f.id] = parseFloat(val.toFixed(6));
    });

    setFormData(randomizedData);
    
    // Automatically trigger AI analysis using the newly generated values
    setLoading(true);
    setError(null);
    
    try {
      const featuresArray = features.map(f => randomizedData[f.id]);
      
      const response = await fetch('http://127.0.0.1:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ features: featuresArray })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Prediction failed');
      
      onPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    const cleared = {};
    features.forEach(f => cleared[f.id] = '');
    setFormData(cleared);
    onPrediction(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const featuresArray = features.map(f => parseFloat(formData[f.id]));
      
      const response = await fetch('http://127.0.0.1:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ features: featuresArray })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Prediction failed');
      
      onPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-accent-blue/10 rounded-lg">
          <Stethoscope className="w-6 h-6 text-accent-blue" />
        </div>
        <h2 className="text-2xl font-bold">Vocal Biomarker Input</h2>
      </div>
      
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-900/30 border border-red-500/50 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
          <p className="text-red-200 text-sm">{error}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-4 mb-8">
        <button 
          type="button" 
          onClick={handleRandomizeAndPredict} 
          disabled={loading || features.length === 0}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-accent-neon/40 text-accent-neon hover:bg-accent-neon/10 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02]"
        >
          <Sparkles className="w-4 h-4" />
          Randomize & Predict
        </button>
        <button 
          type="button" 
          onClick={handleClear} 
          className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-glass-border text-slate-300 hover:bg-white/10 transition-colors shadow-lg"
        >
          Clear Form
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-6 mb-10">
          {features.map((feature) => (
            <div key={feature.id} className="relative group flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <label className="text-sm font-semibold text-slate-300 tracking-wide">{feature.name}</label>
                <div className="relative flex items-center justify-center cursor-help group/tooltip">
                  <HelpCircle className="w-4 h-4 text-slate-400 hover:text-accent-neon transition-colors" />
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-64 p-3 bg-navy-800 border border-glass-border rounded-xl text-xs text-slate-200 opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-50 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                    {feature.description}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-solid border-t-navy-800 border-t-8 border-x-transparent border-x-8 border-b-0"></div>
                  </div>
                </div>
              </div>
              <input
                type="number"
                step="any"
                required
                value={formData[feature.id] || ''}
                onChange={(e) => handleChange(e, feature.id)}
                placeholder={feature.placeholder}
                className="w-full glass-input placeholder:text-slate-500 shadow-inner"
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading || features.length === 0}
          className="w-full flex justify-center items-center gap-3 px-6 py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-accent-blue to-accent-purple hover:opacity-90 transition-all glow-effect disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]"
        >
          {loading ? (
            <><RefreshCw className="w-6 h-6 animate-spin" /> Analyzing Biomarkers...</>
          ) : (
            <><Upload className="w-6 h-6" /> Analyze with AI</>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default DetectionForm;
