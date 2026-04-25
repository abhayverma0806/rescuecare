import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, MapPin, BarChart3 } from 'lucide-react';

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-6">
              RescueCore
            </h1>
            <p className="text-xl lg:text-2xl text-white/70 mb-8 max-w-3xl mx-auto">
              AI-Powered Disaster Response & Volunteer Coordination Platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-gray-900 dark:text-white font-medium hover:shadow-lg transition-all flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-3 rounded-xl bg-gray-100 dark:bg-white/10 backdrop-blur border border-gray-300 dark:border-white/20 text-gray-900 dark:text-white font-medium hover:bg-white/20 transition-all"
              >
                View Demo
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto mt-20">
            <div className="text-center p-4 rounded-xl bg-white shadow-sm dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">500+</div>
              <div className="text-gray-500 dark:text-white/60 text-sm">Active Volunteers</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white shadow-sm dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">1000+</div>
              <div className="text-gray-500 dark:text-white/60 text-sm">Tasks Completed</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white shadow-sm dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">50+</div>
              <div className="text-gray-500 dark:text-white/60 text-sm">Disaster Events</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl bg-white shadow-sm dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10 text-center hover:scale-105 transition-all">
            <Zap className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">AI-Powered Matching</h3>
            <p className="text-gray-500 dark:text-white/60">Smart volunteer-task matching based on skills and location</p>
          </div>
          <div className="p-6 rounded-xl bg-white shadow-sm dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10 text-center hover:scale-105 transition-all">
            <MapPin className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Real-time Tracking</h3>
            <p className="text-gray-500 dark:text-white/60">Live map showing volunteers and tasks in your area</p>
          </div>
          <div className="p-6 rounded-xl bg-white shadow-sm dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10 text-center hover:scale-105 transition-all">
            <BarChart3 className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Smart Analytics</h3>
            <p className="text-gray-500 dark:text-white/60">Track response times, completion rates, and impact metrics</p>
          </div>
        </div>
      </div>
    </div>
  );
}
