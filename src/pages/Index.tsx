import Header from "@/components/Header";
import StudyTimer from "@/components/StudyTimer";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 py-12 flex flex-col items-center">
        <div className="text-center mb-8 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-blue-100/50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Sparkles className="w-4 h-4" />
            <span>Your focus companion</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Time to <span className="text-blue-600">Focus.</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Set your timer, eliminate distractions, and achieve your study goals with calm, focused energy.
          </p>
        </div>

        <div className="w-full max-w-4xl">
          <StudyTimer />
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          <FeatureCard 
            title="Deep Work" 
            desc="Train your brain for sustained concentration." 
            color="bg-blue-500"
          />
          <FeatureCard 
            title="Calm Design" 
            desc="Minimalist interface to reduce cognitive load." 
            color="bg-indigo-500"
          />
          <FeatureCard 
            title="No Distractions" 
            desc="Pure focus without notifications or history." 
            color="bg-slate-800"
          />
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-200/50 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-slate-400 text-sm mb-4">© 2024 StudyFocus. All rights reserved.</p>
          <MadeWithApplaa />
        </div>
      </footer>
    </div>
  );
};

function FeatureCard({ title, desc, color }: { title: string; desc: string; color: string }) {
  return (
    <div className="p-8 bg-white/60 backdrop-blur-md rounded-3xl border border-white/40 shadow-sm hover:shadow-md transition-all">
      <div className={`w-2 h-12 ${color} rounded-full mb-6`} />
      <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

export default Index;