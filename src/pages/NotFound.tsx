import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const state = useRouterState();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      state.location.pathname,
    );
  }, [state.location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="text-center max-w-md bg-white/80 backdrop-blur-xl p-12 rounded-3xl shadow-2xl border border-white/20">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-6xl font-bold text-blue-600">404</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Lost in Thought?</h1>
        <p className="text-slate-600 mb-8">
          The page you're looking for doesn't exist. Let's get you back to your focus session.
        </p>
        <Link to="/">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-12 text-lg font-medium transition-all hover:scale-[1.02]">
            <Home className="mr-2 h-5 w-5" />
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;