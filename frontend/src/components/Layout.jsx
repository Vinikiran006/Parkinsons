import React from 'react';
import { Activity, Github } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <nav className="fixed w-full z-50 glass-card rounded-none border-t-0 border-x-0 border-b border-glass-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-accent-neon/10 rounded-lg">
                <Activity className="w-6 h-6 text-accent-neon" />
              </div>
              <span className="font-bold text-xl tracking-tight">Neuro<span className="text-accent-neon">AI</span></span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#detection" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Detection</a>
                <a href="#dashboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Dashboard</a>
                <a href="#faq" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">FAQ</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-16">
        {children}
      </main>

      <footer className="glass-card rounded-none border-b-0 border-x-0 mt-20">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex justify-center md:justify-start items-center gap-2 mb-6 md:mb-0">
              <Activity className="w-5 h-5 text-accent-neon" />
              <span className="font-semibold text-lg">NeuroAI Platform</span>
            </div>
            <div className="flex justify-center space-x-6 md:order-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <span className="sr-only">GitHub</span>
                <Github className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-8 border-t border-glass-border pt-8">
            <p className="text-base text-slate-400 text-center">
              Disclaimer: This system is intended for educational and research purposes only and should not replace professional medical diagnosis.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
