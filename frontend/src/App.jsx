import React, { useState } from 'react';
import Layout from './components/Layout';
import HeroSection from './components/HeroSection';
import DiseaseInfoSection from './components/DiseaseInfoSection';
import DetectionForm from './components/DetectionForm';
import PredictionResults from './components/PredictionResults';
import ModelDashboard from './components/ModelDashboard';
import FAQSection from './components/FAQSection';

function App() {
  const [predictionResult, setPredictionResult] = useState(null);
  
  return (
    <Layout>
      <HeroSection />
      <DiseaseInfoSection />
      
      {/* Main Detection Area */}
      <div id="detection" className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-accent-purple/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <DetectionForm onPrediction={setPredictionResult} />
          <PredictionResults result={predictionResult} />
        </div>
      </div>
      
      <ModelDashboard />
      <FAQSection />
    </Layout>
  );
}

export default App;
