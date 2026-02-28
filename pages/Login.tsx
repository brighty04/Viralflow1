import React, { useState } from 'react';
import { Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-indigo/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-pink/20 rounded-full blur-[120px]" />

      <div className="z-10 w-full max-w-md p-8">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-indigo to-brand-pink rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-brand-indigo/20">
            <Zap size={32} className="text-white fill-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">ViralFlow AI</h1>
          <p className="text-zinc-400 text-lg">Turn Channel Data into Viral Shorts.</p>
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl">
          <button 
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-white text-black hover:bg-zinc-200 font-semibold py-3 px-4 rounded-xl flex items-center justify-center space-x-3 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
               <div className="w-5 h-5 border-2 border-zinc-300 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                <span>Continue with Google</span>
              </>
            )}
          </button>
          
          <div className="mt-6 space-y-3">
             <div className="flex items-center space-x-2 text-zinc-500 text-sm">
                <CheckCircle2 size={16} className="text-brand-indigo" />
                <span>Connect your YouTube Channel</span>
             </div>
             <div className="flex items-center space-x-2 text-zinc-500 text-sm">
                <CheckCircle2 size={16} className="text-brand-indigo" />
                <span>AI Competitor Analysis</span>
             </div>
             <div className="flex items-center space-x-2 text-zinc-500 text-sm">
                <CheckCircle2 size={16} className="text-brand-indigo" />
                <span>1-Click Video Generation</span>
             </div>
          </div>
        </div>
        
        <p className="text-center text-zinc-600 text-xs mt-8">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};