import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RotateCcw, CheckCircle2, Sparkles } from "lucide-react";
import { encouragements } from "@/data/study-tips";
import { cn } from "@/lib/utils";

export default function StudyTimer() {
  const [duration, setDuration] = useState(25); // minutes
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [encouragement, setEncouragement] = useState("");
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsCompleted(true);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  useEffect(() => {
    if (!isActive && !isCompleted) {
      setTimeLeft(duration * 60);
    }
  }, [duration, isActive, isCompleted]);

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setEncouragement(encouragements[Math.floor(Math.random() * encouragements.length)]);
      }, 15000);
      setEncouragement(encouragements[Math.floor(Math.random() * encouragements.length)]);
      return () => clearInterval(interval);
    } else {
      setEncouragement("");
    }
  }, [isActive]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setIsCompleted(false);
    setTimeLeft(duration * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((duration * 60 - timeLeft) / (duration * 60)) * 100;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-8">
      {/* Visual Focus Ring */}
      <div className="relative flex items-center justify-center">
        <svg className="w-72 h-72 transform -rotate-90">
          <circle
            cx="144"
            cy="144"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-100"
          />
          <circle
            cx="144"
            cy="144"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease' }}
            strokeLinecap="round"
            className={cn(
              "transition-colors duration-500",
              isActive ? "text-blue-500" : "text-slate-300"
            )}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {isCompleted ? (
            <div className="animate-in zoom-in duration-500 flex flex-col items-center">
              <CheckCircle2 className="w-16 h-16 text-green-500 mb-2" />
              <span className="text-2xl font-bold text-slate-800">Done!</span>
            </div>
          ) : (
            <>
              <span className="text-6xl font-mono font-bold text-slate-800 tracking-tighter">
                {formatTime(timeLeft)}
              </span>
              <span className="text-sm font-medium text-slate-400 uppercase tracking-widest mt-2">
                {isActive ? "Focusing..." : "Ready?"}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Encouragement Message */}
      <div className="h-8 flex items-center justify-center">
        {encouragement && (
          <p className="text-blue-600 font-medium animate-in fade-in slide-in-from-bottom-2 duration-700 flex items-center">
            <Sparkles className="w-4 h-4 mr-2" />
            {encouragement}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="w-full max-w-sm space-y-8 bg-white/50 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-xl">
        {!isActive && !isCompleted && (
          <div className="space-y-4">
            <div className="flex justify-between text-sm font-medium text-slate-600">
              <span>Duration</span>
              <span>{duration} minutes</span>
            </div>
            <Slider
              value={[duration]}
              onValueChange={(val) => setDuration(val[0])}
              max={60}
              min={5}
              step={5}
              className="py-4"
            />
          </div>
        )}

        <div className="flex items-center justify-center space-x-4">
          {isCompleted ? (
            <Button 
              onClick={resetTimer}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-blue-200 transition-all"
            >
              Start New Session
            </Button>
          ) : (
            <>
              <Button
                onClick={toggleTimer}
                size="lg"
                className={cn(
                  "h-16 w-16 rounded-full shadow-lg transition-all hover:scale-110",
                  isActive 
                    ? "bg-amber-100 text-amber-600 hover:bg-amber-200" 
                    : "bg-blue-600 text-white hover:bg-blue-700"
                )}
              >
                {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
              </Button>
              
              <Button
                onClick={resetTimer}
                variant="outline"
                size="lg"
                className="h-16 w-16 rounded-full border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all"
              >
                <RotateCcw className="w-6 h-6" />
              </Button>
            </>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-400 text-center max-w-xs">
        Educational support only. Does not replace learning guidance.
      </p>
    </div>
  );
}