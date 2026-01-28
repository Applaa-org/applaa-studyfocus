import { Header } from "./Header";
import { MadeWithApplaa } from "./made-with-applaa";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-indigo-50/30 dark:from-slate-950 dark:to-slate-900">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        {children}
      </main>
      <footer className="py-6 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="container mx-auto px-4 flex flex-col items-center gap-4">
          <p className="text-sm text-slate-500 text-center max-w-md">
            Educational support only. StudyFocus is designed to help you manage your time effectively. It does not replace professional learning guidance.
          </p>
          <MadeWithApplaa />
        </div>
      </footer>
    </div>
  );
};