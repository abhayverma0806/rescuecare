import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Brain, MapPin, BarChart3, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useTour } from '../contexts/TourContext';

const subheadings = ["Real-time Coordination", "AI Volunteer Matching", "Smart Dispatch"];

export function Landing() {
  const [subheadingIndex, setSubheadingIndex] = useState(0);
  const { startTour } = useTour();

  useEffect(() => {
    const interval = setInterval(() => {
      setSubheadingIndex((prev) => (prev + 1) % subheadings.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0F172A]">
      {/* Animated Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-start/20 blur-[120px] animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-start/20 blur-[120px] animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-purple-500/20 blur-[120px] animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 container mx-auto px-6 py-12 flex flex-col min-h-screen">
        {/* Navigation */}
        <nav className="flex justify-between items-center glass-card px-6 py-4 mb-16">
          <div className="text-2xl font-bold text-gradient">DisasterApp</div>
          <div className="space-x-4">
            <Link to="/login" className="text-white/80 hover:text-white transition-colors">Login</Link>
            <Link to="/register">
              <Button variant="primary" className="py-2 px-4">Register</Button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent"
          >
            Disaster Response
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="h-12"
          >
            <p className="text-2xl md:text-3xl text-white/80 transition-opacity duration-500">
              {subheadings[subheadingIndex]}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mt-8"
          >
            <Link to="/login">
              <Button variant="primary" className="w-full sm:w-auto flex items-center justify-center space-x-2 text-lg">
                <span>Launch Dashboard</span>
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Button onClick={startTour} variant="glass" className="w-full sm:w-auto flex items-center justify-center space-x-2 text-lg group">
              <Play size={20} className="text-secondary-start group-hover:text-secondary-end transition-colors" />
              <span>Start Demo Tour</span>
            </Button>
          </motion.div>
        </main>

        {/* Floating Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          <Card hoverLift className="text-center">
            <div className="text-4xl font-bold text-gradient mb-2">500+</div>
            <div className="text-white/60">Volunteers Active</div>
          </Card>
          <Card hoverLift className="text-center">
            <div className="text-4xl font-bold text-gradient-secondary mb-2">1,000+</div>
            <div className="text-white/60">Tasks Completed</div>
          </Card>
          <Card hoverLift className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">50+</div>
            <div className="text-white/60">Disaster Events</div>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <Card hoverLift>
            <Brain size={40} className="text-primary-start mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white/90">AI-Powered Matching</h3>
            <p className="text-white/60">Smart algorithms pair the right volunteer skills with the right tasks instantly.</p>
          </Card>
          <Card hoverLift>
            <MapPin size={40} className="text-secondary-start mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white/90">Real-time Tracking</h3>
            <p className="text-white/60">Live maps and updates for volunteer locations and task progress.</p>
          </Card>
          <Card hoverLift>
            <BarChart3 size={40} className="text-purple-500 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white/90">Smart Analytics</h3>
            <p className="text-white/60">Comprehensive dashboards and insights to improve response efficiency.</p>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-24 mb-12">
          <Card className="text-center py-16 px-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-start/10 to-secondary-start/10"></div>
            <h2 className="text-4xl font-bold text-white mb-6 relative z-10">Ready to Make a Difference?</h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto relative z-10">Join our network of volunteers and coordinators to save lives and rebuild communities faster.</p>
            <Link to="/register" className="relative z-10">
              <Button variant="primary" className="text-lg px-8">Get Started Now</Button>
            </Link>
          </Card>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center text-white/60">
          <div>&copy; 2026 DisasterApp. All rights reserved.</div>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
