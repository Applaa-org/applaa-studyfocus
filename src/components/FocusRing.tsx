import { cn } from "@/lib/utils";

interface FocusRingProps {
  progress: number; // 0 to 100
  isActive: boolean;
  children: React.ReactNode;
}

export const FocusRing = ({ progress, isActive, children }: FocusRingProps) => {
  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      {/* Background Glow */}
      <div className={cn(
        "absolute inset-0 rounded-full blur-3xl transition-all duration-1000 opacity-20",
        isActive ? "bg-indigo-500 scale-110" : "bg-slate-300 scale-100"
      )} />
      
      <svg className="w-72 h-72 md:w-80 md:h-80 transform -rotate-90 drop-shadow-xl">
        {/* Background Circle */}
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          className="stroke-slate-200 dark:stroke-slate-800 fill-none"
          strokeWidth="8"
        />
        {/* Progress Circle */}
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          className={cn(
            "stroke-indigo-500 fill-none transition-all duration-500 ease-linear",
            isActive ? "opacity-100" : "opacity-30"
          )}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
};