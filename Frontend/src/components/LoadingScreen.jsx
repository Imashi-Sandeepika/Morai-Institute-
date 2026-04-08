import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f8fafc] backdrop-blur-sm">
      <div className="relative flex flex-col items-center">
        {/* Animated Background Glow */}
        <div className="absolute inset-0 max-w-sm mx-auto bg-blue-400 blur-[80px] opacity-20 rounded-full animate-pulse-slow"></div>

        {/* Logo Animation */}
        <div className="bg-[#1e1b4b] text-white font-extrabold text-5xl w-24 h-24 rounded-2xl flex items-center justify-center relative shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 mb-8 z-10 animate-pulse">
            <span className="relative z-10 tracking-tighter flex items-center justify-center">
                <span className="text-white">M</span>
                <span className="absolute bottom-2 right-0 text-emerald-400 text-4xl opacity-90 rotate-12 font-[1000]">v</span>
            </span>
            
            {/* Spinning Border Effect */}
            <div className="absolute inset-0 border-4 border-transparent border-t-emerald-400 border-l-[#3b82f6] rounded-2xl animate-spin" style={{ animationDuration: '3s' }}></div>
        </div>

        {/* Loading Text */}
        <div className="flex flex-col items-center z-10">
            <h2 className="font-[1000] text-gray-900 text-2xl tracking-tight leading-tight mb-2">
                Morai Institute OS
            </h2>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#3b82f6] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-[#3b82f6] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-[#3b82f6] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <p className="text-[12px] text-gray-400 font-bold tracking-[0.2em] uppercase mt-4">
                Loading Workspace...
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
