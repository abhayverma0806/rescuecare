import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useAuth } from '../contexts/AuthContext';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await login(email, password);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-[#0F172A]">
      {/* Left side - Animated Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary-start/5 items-center justify-center">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary-start/20 blur-[100px] animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary-start/20 blur-[100px] animate-blob" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating Particles/Shapes */}
        <div className="relative z-10 w-full h-full flex items-center justify-center" style={{ perspective: '1000px' }}>
           <motion.div 
             animate={{ rotateY: 360, rotateX: 360 }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="w-64 h-64 border border-white/20 rounded-full flex items-center justify-center relative transform-style-3d"
           >
             <div className="absolute w-48 h-48 border border-white/30 rounded-full transform rotate-45"></div>
             <div className="absolute w-32 h-32 border border-primary-start/50 rounded-full transform -rotate-45 shadow-[0_0_30px_rgba(99,102,241,0.5)]"></div>
             <div className="w-16 h-16 bg-gradient-to-tr from-primary-start to-secondary-start rounded-full shadow-[0_0_50px_rgba(99,102,241,0.8)]"></div>
           </motion.div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <Link to="/" className="absolute top-8 left-8 text-white/60 hover:text-white flex items-center space-x-2 transition-colors">
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </Link>
        
        <Card className="w-full max-w-md p-8 md:p-10 z-10">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gradient mb-2">Welcome Back</h2>
            <p className="text-white/60">Sign in to coordinate disaster response</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" required />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 text-white/60 cursor-pointer">
                <input type="checkbox" className="rounded border-white/10 bg-white/5 text-primary-start focus:ring-primary-start focus:ring-offset-[#0F172A]" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-primary-start hover:text-primary-end transition-colors">Forgot password?</a>
            </div>

            <Button type="submit" className="w-full" variant="primary" disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#0F172A] text-white/40">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <Button type="button" variant="glass" className="flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>Google</span>
              </Button>
              <Button type="button" variant="glass" className="flex items-center justify-center space-x-2">
                <Github size={20} />
                <span>GitHub</span>
              </Button>
            </div>
          </div>
          
          <p className="mt-8 text-center text-sm text-white/60">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-start hover:text-primary-end transition-colors font-medium">Sign up</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
