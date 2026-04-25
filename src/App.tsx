import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { Layout } from './components/layout/Layout';
import { TaskProvider } from './contexts/TaskContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { TourProvider } from './contexts/TourContext';
import { TourGuide } from './components/tour/TourGuide';

// Lazy loaded pages for code splitting & performance
const Landing = React.lazy(() => import('./pages/Landing').then(m => ({ default: m.Landing })));
const Login = React.lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const Register = React.lazy(() => import('./pages/Register').then(m => ({ default: m.Register })));
const Dashboard = React.lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const Tasks = React.lazy(() => import('./pages/Tasks').then(m => ({ default: m.Tasks })));
const Profile = React.lazy(() => import('./pages/Profile').then(m => ({ default: m.Profile })));
const MyTasks = React.lazy(() => import('./pages/MyTasks').then(m => ({ default: m.MyTasks })));
const Admin = React.lazy(() => import('./pages/Admin').then(m => ({ default: m.Admin })));
const Privacy = React.lazy(() => import('./pages/Privacy').then(m => ({ default: m.Privacy })));
const Terms = React.lazy(() => import('./pages/Terms').then(m => ({ default: m.Terms })));
const Contact = React.lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));

const PageLoader = () => (
  <div className="w-full h-[60vh] flex items-center justify-center">
    <div className="w-12 h-12 rounded-full border-4 border-white/10 border-t-primary-start animate-spin"></div>
  </div>
);

// Wrapper for animated routes
const AnimatedRoute = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
};

// Route mapping to handle AnimatePresence properly with useLocation
const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedRoute><Landing /></AnimatedRoute>} />
        <Route path="/login" element={<AnimatedRoute><Login /></AnimatedRoute>} />
        <Route path="/register" element={<AnimatedRoute><Register /></AnimatedRoute>} />
        <Route path="/dashboard" element={<AnimatedRoute><Layout><Dashboard /></Layout></AnimatedRoute>} />
        <Route path="/tasks" element={<AnimatedRoute><Layout><Tasks /></Layout></AnimatedRoute>} />
        <Route path="/my-tasks" element={<AnimatedRoute><Layout><MyTasks /></Layout></AnimatedRoute>} />
        <Route path="/profile" element={<AnimatedRoute><Layout><Profile /></Layout></AnimatedRoute>} />
        <Route path="/admin" element={<AnimatedRoute><Layout><Admin /></Layout></AnimatedRoute>} />
        <Route path="/privacy" element={<AnimatedRoute><Privacy /></AnimatedRoute>} />
        <Route path="/terms" element={<AnimatedRoute><Terms /></AnimatedRoute>} />
        <Route path="/contact" element={<AnimatedRoute><Contact /></AnimatedRoute>} />
        <Route path="*" element={<AnimatedRoute><Layout><div className="p-20 text-center text-white">404 - Not Found</div></Layout></AnimatedRoute>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <BrowserRouter>
      {/* Premium Toast Notifications Configuration */}
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          duration: 4000,
          className: '!bg-white/95 dark:!bg-[#0F172A]/95 !backdrop-blur-xl !border !border-slate-200 dark:!border-white/10 !text-slate-800 dark:!text-white !rounded-2xl !shadow-2xl !overflow-hidden relative before:absolute before:bottom-0 before:left-0 before:h-1 before:bg-gradient-to-r before:from-primary-start before:to-secondary-start before:animate-[toast-progress_4s_linear_forwards]',
          success: {
            icon: <CheckCircle className="text-green-400" size={24} />,
          },
          error: {
            icon: <AlertCircle className="text-red-500" size={24} />,
            className: '!border-red-500/30 before:!from-red-500 before:!to-orange-500 !bg-white/95 dark:!bg-[#0F172A]/95 !backdrop-blur-xl !text-slate-800 dark:!text-white !rounded-2xl relative before:absolute before:bottom-0 before:left-0 before:h-1 before:animate-[toast-progress_4s_linear_forwards]'
          },
          icon: <Info className="text-blue-400" size={24} />
        }} 
      />
      
      <ThemeProvider>
        <TourProvider>
          <TaskProvider>
            <Suspense fallback={<PageLoader />}>
              <AnimatedRoutes />
              <TourGuide />
            </Suspense>
          </TaskProvider>
        </TourProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
