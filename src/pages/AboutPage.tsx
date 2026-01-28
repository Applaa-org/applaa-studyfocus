import { Header } from "@/components/Header";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Shield, Zap, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-8">Our Mission</h1>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            StudyFocus was built with a simple goal: to help students reclaim their attention in a world full of digital noise. We believe that deep work is a superpower.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="p-8 bg-white rounded-3xl shadow-sm">
              <Zap className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <h3 className="font-bold text-slate-800 mb-2">Simplicity</h3>
              <p className="text-sm text-slate-500">No complex settings. Just set your time and start.</p>
            </div>
            <div className="p-8 bg-white rounded-3xl shadow-sm">
              <Shield className="w-10 h-10 text-indigo-500 mx-auto mb-4" />
              <h3 className="font-bold text-slate-800 mb-2">Privacy</h3>
              <p className="text-sm text-slate-500">We don't store your history. Your focus is your own.</p>
            </div>
            <div className="p-8 bg-white rounded-3xl shadow-sm">
              <Heart className="w-10 h-10 text-rose-500 mx-auto mb-4" />
              <h3 className="font-bold text-slate-800 mb-2">Support</h3>
              <p className="text-sm text-slate-500">Gentle encouragement to keep you motivated.</p>
            </div>
          </div>

          <div className="bg-blue-600 text-white p-12 rounded-[3rem] shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">Ready to start?</h2>
            <p className="text-blue-100 mb-8">Join thousands of students who use StudyFocus to ace their exams.</p>
            <a href="/" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-colors">
              Go to Timer
            </a>
          </div>
        </div>
      </main>
      <MadeWithApplaa />
    </div>
  );
}