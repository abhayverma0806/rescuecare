import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  bio?: string;
  skills: string[];
  isAvailable: boolean;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('rescuecore_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse user', e);
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Demo login - any email/password works for testing
      const demoUser: User = {
        id: 'user-1',
        name: email.split('@')[0] || 'Demo User',
        email: email,
        skills: ['First Aid', 'CPR'],
        isAvailable: true,
        isAdmin: email === 'admin@example.com',
      };
      
      localStorage.setItem('rescuecore_user', JSON.stringify(demoUser));
      setUser(demoUser);
      toast.success(`Welcome back, ${demoUser.name}!`);
      navigate('/dashboard');
      return true;
    } catch (error) {
      toast.error('Login failed');
      return false;
    }
  };

  const signUp = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const newUser: User = {
        id: Date.now().toString(),
        name: name,
        email: email,
        skills: [],
        isAvailable: true,
        isAdmin: false,
      };
      
      localStorage.setItem('rescuecore_user', JSON.stringify(newUser));
      setUser(newUser);
      toast.success(`Welcome, ${name}! Account created.`);
      navigate('/dashboard');
      return true;
    } catch (error) {
      toast.error('Sign up failed');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rescuecore_user');
    toast.success('Logged out');
    navigate('/');
  };

  const updateUser = async (userData: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...userData };
      setUser(updated);
      localStorage.setItem('rescuecore_user', JSON.stringify(updated));
      toast.success('Profile updated');
    }
  };

  const changePassword = async (current: string, newPass: string): Promise<boolean> => {
    toast.success('Password changed');
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, login, signUp, logout, updateUser, changePassword, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
