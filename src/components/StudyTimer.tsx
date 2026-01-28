import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RotateCcw, CheckCircle2, Sparkles } from "lucide-react";
import { FocusRing } from "./FocusRing";
import { showSuccess } from "@/utils/toast";
import { cn } from "@/lib/utils";

const ENCOURAGEMENTS = [
  "You're doing great!",
  "Keep going, you've got this.",
  "Focus on one thing at a time.",
  "Every minute counts.",
  "Your future self will thank you.",
  "Stay curious, stay focused.",
  "Small steps lead to big results.",
  "You are capable of amazing things."
];

export const StudyTimer = () => {
  const [duration, setDuration] = useState(25); // minutes
  const [timeLeft, setTimeLeft] = useState(25 * 60); // seconds
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [encouragement, setEncouragement] = useState(ENCOURAGEMENTS[0]);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTimeLeft(duration * 60);
    setIsCompleted(false);
  }, [duration]);

  useEffect(() => {
    setTimeLeft(duration * 60);
  }, [duration]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsCompleted(true);
      showSuccess("Great job! You finished your study session.");
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Change encouragement every 5 minutes or on start
  useEffect(() => {
    if (isActive) {
      const index = Math.floor(Math.random() * ENCOURAGEMENTS.length);
      setEncouragement(ENCOURAGEMENTS[index]);
    }
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / (duration * 60)) * 100;

  return (
    <div className="flex flex-col items-center space-y-12 max-w-xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          {isCompleted ? "Session Complete!" : isActive ? "Focusing..." : "Ready to Study?"}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 italic min-h-[1.5rem]">
          {isActive && encouragement}
        </p>
      </div>

      <FocusRing progress={progress} isActive={isActive}>
        <div className="text-center">
          <span className="text-6xl md:text-7xl font-mono font-bold tracking-tighter text-slate-900 dark:text-slate-100">
            {formatTime(timeLeft)}
          </span>
        </div>
      </FocusRing>

      {isCompleted ? (
        <div className="flex flex-col items-center space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="flex items-center gap-2 text-green-600 font-semibold text-xl">
            <CheckCircle2 className="w-6 h-6" />
            Well done!
          </div>
          <Button 
            onClick={resetTimer}
            size="lg"
            className="rounded-full px-8 bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200"
          >
            Start New Session
          </Button>
        </div>
      ) : (
        <div className="w-full space-y-10">
          {!isActive && (
            <div className="space-y-4 px-4">
              <div className="flex justify-between text-sm font-medium text-slate-600">
                <span>Duration</span>
                <span className="text-indigo-600">{duration} minutes</span>
              </div>
              <Slider
                value={[duration]}
                onValueChange={(vals) => setDuration(vals[0])}
                min={1}
                max={60}
                step={1}
                className="py-4"
              />
            </div>
          )}

          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={resetTimer}
              className="h-14 w-14 rounded-full border-slate-200 hover:bg-slate-50"
              disabled={!isActive && timeLeft === duration * 60}
            >
              <RotateCcw className="h-6 w-6 text-slate-600" />
            </Button>

            <Button
              onClick={() => setIsActive(!isActive)}
              size="lg"
              className={cn(
                "h-20 w-20 rounded-full shadow-xl transition-all duration-300 hover:scale-105",
                isActive 
                  ? "bg-slate-100 text-slate-900 hover:bg-slate-200 border-2 border-slate-200" 
                  : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200"
              )}
            >
              {isActive ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
            </Button>

            <div className="h-14 w-14 flex items-center justify-center">
              {isActive && <Sparkles className="h-6 w-6 text-indigo-400 animate-pulse" />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};