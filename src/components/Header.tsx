import { Link } from "@tanstack/react-router";
import { Brain, Settings2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/70 backdrop-blur-xl dark:bg-slate-950/70 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg transition-transform group-hover:scale-105">
            <Brain className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            StudyFocus
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Timer
          </Link>
          <Link 
            to="/" 
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-1"
          >
            <Settings2 className="w-4 h-4" />
            Settings
          </Link>
          <Link 
            to="/" 
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-1"
          >
            <Info className="w-4 h-4" />
            About
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <div className="h-8 w-[1px] bg-slate-200 hidden md:block" />
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider hidden sm:block">
            Stay Focused
          </span>
        </div>
      </div>
    </header>
  );
};