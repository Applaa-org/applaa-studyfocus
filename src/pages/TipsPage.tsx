import { Header } from "@/components/Header";
import { studyTips } from "@/data/study-tips";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Timer, Layout, Droplets, Smartphone, Repeat } from "lucide-react";
import { MadeWithApplaa } from "@/components/made-with-applaa";

const iconMap: Record<string, any> = {
  Timer,
  Brain,
  Layout,
  Droplets,
  Smartphone,
  Repeat
};

export default function TipsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Master Your Focus</h1>
            <p className="text-lg text-slate-600">
              Science-backed techniques to help you study smarter, not harder.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studyTips.map((tip) => {
              const Icon = iconMap[tip.icon];
              return (
                <Card key={tip.id} className="border-none shadow-md hover:shadow-xl transition-shadow duration-300 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-blue-500 uppercase tracking-wider">
                        {tip.category}
                      </span>
                      <CardTitle className="text-xl text-slate-800">{tip.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">
                      {tip.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
      <MadeWithApplaa />
    </div>
  );
}