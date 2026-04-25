import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { supabase } from '../lib/supabase';

const SKILLS = ['First Aid', 'CPR', 'Search & Rescue', 'Medical', 'Logistics', 'Driving', 'Communications'];

export function Register() {
  const navigate = useNavigate();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            name: formData.name,
            phone: formData.phone,
            skills: selectedSkills,
            isAvailable: true,
            isAdmin: false
          }
        }
      });

      if (error) throw error;

      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error: any) {
      toast.error(error.message || 'Failed to register');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  return (
    <div className="min-h-screen flex bg-[#0F172A]">
      {/* Left side - Animated Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary-start/5 items-center justify-center">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary-start/20 blur-[100px] animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary-start/20 blur-[100px] animate-blob" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative z-10 w-full h-full flex items-center justify-center">
           <motion.div 
             animate={{ rotateZ: 360 }}
             transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
             className="w-96 h-96 grid grid-cols-2 gap-4 p-8"
           >
             {[...Array(4)].map((_, i) => (
                <div key={i} className="glass-card flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl">
                    <div className={`w-16 h-16 rounded-full blur-md ${i % 2 === 0 ? 'bg-primary-start/50' : 'bg-secondary-start/50'}`}></div>
                </div>
             ))}
           </motion.div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative overflow-y-auto max-h-screen">
        <Link to="/" className="absolute top-8 left-8 text-white/60 hover:text-white flex items-center space-x-2 transition-colors z-20">
          <ArrowLeft size={20} />
          <span>Back</span>
        </Link>
        
        <Card className="w-full max-w-md p-8 md:p-10 z-10 my-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gradient mb-2">Create Account</h2>
            <p className="text-white/60">Join our disaster response network</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} type="text" placeholder="Alex Johnson" required />
            <Input label="Email Address" name="email" value={formData.email} onChange={handleChange} type="email" placeholder="name@example.com" required />
            <Input label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+1 (555) 000-0000" />
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/90 ml-1">Your Skills</label>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map(skill => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                      selectedSkills.includes(skill) 
                        ? 'bg-gradient-to-r from-primary-start to-primary-end text-white shadow-lg' 
                        : 'glass-card text-white/60 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/90 ml-1">Location</label>
              <Button type="button" variant="glass" className="w-full flex items-center justify-between text-white/60">
                <span>Detect Location</span>
                <MapPin size={20} className="text-secondary-start" />
              </Button>
            </div>

            <Input label="Password" name="password" value={formData.password} onChange={handleChange} type="password" placeholder="••••••••" required />

            <Button type="submit" className="w-full" variant="primary" disabled={isLoading}>
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#0F172A] text-white/40">Or sign up with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <Button type="button" variant="glass" className="flex items-center justify-center space-x-2">
                <Github size={20} />
                <span>GitHub</span>
              </Button>
              <Button type="button" variant="glass" className="flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>Google</span>
              </Button>
            </div>
          </div>
          
          <p className="mt-8 text-center text-sm text-white/60">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-start hover:text-primary-end transition-colors font-medium">Sign in</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
