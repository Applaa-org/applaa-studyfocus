import { Link } from "@tanstack/react-router";
import { Brain, Timer, BookOpen, Info, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Brain className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent tracking-tight">
            StudyFocus
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-1">
          <NavLink to="/" icon={<Timer className="w-4 h-4" />} label="Timer" />
          <NavLink to="/tips" icon={<BookOpen className="w-4 h-4" />} label="Study Tips" />
          <NavLink to="/about" icon={<Info className="w-4 h-4" />} label="About" />
          <NavLink to="/contact" icon={<Mail className="w-4 h-4" />} label="Contact" />
        </nav>

        <div className="md:hidden">
          {/* Mobile menu could go here, but keeping it simple for now */}
          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
            <div className="w-4 h-0.5 bg-slate-600 mb-1"></div>
            <div className="w-4 h-0.5 bg-slate-600"></div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center space-x-2 px-4 py-2 rounded-full text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium",
        "active:scale-95"
      )}
      activeProps={{ className: "text-blue-600 bg-blue-50/50" }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}