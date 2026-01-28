import { Layout } from "@/components/Layout";
import { StudyTimer } from "@/components/StudyTimer";
import { Card } from "@/components/ui/card";

const Index = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-12">
        <section className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Focus on your <span className="text-indigo-600">Success</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A simple, distraction-free space designed to help you achieve your study goals through focused intervals.
          </p>
        </section>

        <Card className="p-8 md:p-12 border-none shadow-2xl shadow-indigo-100/50 dark:shadow-none bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
          <StudyTimer />
        </Card>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white/40 border border-white/20 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Set Your Goal</h3>
            <p className="text-sm text-slate-600">Choose a duration that works for your current task. Short bursts are often more effective.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/40 border border-white/20 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Eliminate Noise</h3>
            <p className="text-sm text-slate-600">Put your phone away and close unnecessary tabs. This is your time to focus.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/40 border border-white/20 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Take Breaks</h3>
            <p className="text-sm text-slate-600">Once the timer finishes, stand up and stretch. Your brain needs rest to process information.</p>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;