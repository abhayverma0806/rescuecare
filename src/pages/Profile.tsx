import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Pencil, Check, X, MapPin, Trash2, Key } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAutoSave } from '../hooks/useAutoSave';
import { useAuth } from '../contexts/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('Overview');
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(user?.name || 'User');
  const [skills, setSkills] = useState(user?.skills || []);
  const [isAvailable, setIsAvailable] = useState(user?.isAvailable ?? true);
  const { value: bio, setValue: setBio, status: saveStatus } = useAutoSave('Passionate volunteer ready to help when disasters strike. Certified in advanced first aid and CPR.');
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const tabs = ['Overview', 'Skills', 'Settings'];

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  return (
    <div className="flex flex-col h-full relative min-h-screen pb-24 animate-in fade-in duration-500">
      
      {/* Cover Section */}
      <div className="relative h-64 md:h-80 w-full rounded-3xl overflow-hidden mb-20 group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-start/40 via-[#0F172A] to-secondary-start/40 animate-blob mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[#0F172A]/50 backdrop-blur-sm"></div>
        
        {/* Avatar */}
        <div className="absolute -bottom-16 left-8 md:left-12 flex items-end space-x-6 z-20">
          <div className="relative group/avatar cursor-pointer">
            <div className="w-32 h-32 rounded-full border-4 border-[#0F172A] bg-gradient-to-tr from-primary-start to-secondary-start p-[2px] shadow-2xl">
              <div className="w-full h-full rounded-full bg-[#0F172A] flex items-center justify-center text-4xl font-bold text-gray-900 dark:text-white overflow-hidden relative">
                {name.charAt(0)}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity backdrop-blur-sm">
                  <Camera className="text-gray-900 dark:text-white" size={24} />
                </div>
              </div>
            </div>
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-[#0F172A] rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="px-8 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end mb-8 -mt-8 relative z-10">
        <div className="ml-0 md:ml-40 mt-16 md:mt-0">
          <div className="flex items-center space-x-3">
            {isEditingName ? (
              <div className="flex items-center space-x-2">
                <input 
                  autoFocus
                  className="glass-input py-1 px-3 text-2xl font-bold text-slate-900 dark:text-white w-64"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
                />
              </div>
            ) : (
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center group/name">
                {name}
                <button onClick={() => setIsEditingName(true)} className="ml-3 opacity-0 group-hover/name:opacity-100 transition-opacity text-slate-400 dark:text-white/40 hover:text-slate-800 dark:hover:text-gray-900 dark:text-white">
                  <Pencil size={18} />
                </button>
              </h1>
            )}
          </div>
          <p className="text-slate-500 dark:text-white/60 mt-1">{user?.email || 'email@example.com'} • Member since Jan 2026</p>
        </div>
      </div>

      {/* Premium Tabs */}
      <div className="flex space-x-2 px-4 md:px-12 mb-8 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === tab ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-gray-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white shadow-sm dark:bg-white/5'}`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="profile-active-tab"
                className="absolute inset-0 bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/20 rounded-xl"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="px-4 md:px-12 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'Overview' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                  {/* Bio Auto-save */}
                  <Card className="relative">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">About Me</h3>
                      <div className="text-xs font-medium text-slate-400 dark:text-white/40 flex items-center space-x-1 h-5">
                        {saveStatus === 'saving' && <span className="animate-pulse">Saving...</span>}
                        {saveStatus === 'saved' && <span className="text-green-500 dark:text-green-400 flex items-center"><Check size={12} className="mr-1"/> Saved</span>}
                      </div>
                    </div>
                    <textarea 
                      className="w-full bg-transparent border-none text-gray-700 dark:text-white/80 focus:ring-0 resize-none min-h-[120px] placeholder-white/20 outline-none"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Write a short bio about yourself..."
                    />
                  </Card>

                  <div className="grid grid-cols-3 gap-4">
                    <Card className="text-center p-4">
                      <div className="text-2xl font-bold text-gradient mb-1">24</div>
                      <div className="text-xs text-gray-500 dark:text-white/60 uppercase tracking-wider">Tasks Done</div>
                    </Card>
                    <Card className="text-center p-4">
                      <div className="text-2xl font-bold text-gradient-secondary mb-1">156</div>
                      <div className="text-xs text-gray-500 dark:text-white/60 uppercase tracking-wider">Hours</div>
                    </Card>
                    <Card className="text-center p-4">
                      <div className="text-2xl font-bold text-yellow-400 mb-1">4.8⭐</div>
                      <div className="text-xs text-gray-500 dark:text-white/60 uppercase tracking-wider">Rating</div>
                    </Card>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Availability Toggle */}
                  <Card className="flex items-center justify-between p-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Availability</h3>
                      <p className="text-sm text-slate-500 dark:text-white/60">Ready for dispatch</p>
                    </div>
                    <button 
                      onClick={() => setIsAvailable(!isAvailable)}
                      className={`relative w-14 h-8 rounded-full transition-colors duration-300 focus:outline-none ${isAvailable ? 'bg-green-500' : 'bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/20'}`}
                    >
                      <motion.div 
                        className="absolute top-1 bottom-1 w-6 h-6 bg-white rounded-full shadow-md"
                        animate={{ left: isAvailable ? '32px' : '4px' }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </Card>

                  {/* Location Preview */}
                  <Card className="p-0 overflow-hidden">
                    <div className="p-4 border-b border-gray-200 dark:border-white/10">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center"><MapPin size={18} className="mr-2 text-primary-start"/> Base Location</h3>
                    </div>
                    <div className="h-48 w-full bg-[#0F172A] relative overflow-hidden">
                      <div className="absolute inset-0 opacity-40 bg-[url('https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/13/2411/3080.png')] bg-cover bg-center"></div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 bg-primary-start/20 rounded-full shadow-[0_0_30px_rgba(99,102,241,0.5)]">
                         <div className="w-4 h-4 bg-primary-start rounded-full border-2 border-white"></div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'Skills' && (
              <div className="space-y-8">
                <Card>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Current Skills</h3>
                    <Button variant="glass" className="py-1.5 text-sm">Add Skill</Button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {skills.map(skill => (
                      <div key={skill} className="group relative bg-gradient-to-r from-primary-start/20 to-secondary-start/20 border border-gray-200 dark:border-white/10 px-4 py-2 rounded-full flex items-center space-x-2 transition-all hover:pr-10 overflow-hidden">
                        <span className="text-gray-900 dark:text-white text-sm font-medium">{skill}</span>
                        <button 
                          onClick={() => removeSkill(skill)}
                          className="absolute right-2 opacity-0 group-hover:opacity-100 p-1 bg-gray-100 dark:bg-white/10 hover:bg-red-500/50 rounded-full text-gray-900 dark:text-white transition-all"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {skills.map((skill, i) => (
                    <Card key={`${skill}-slider`} className="p-6">
                      <div className="flex justify-between text-sm mb-4">
                        <span className="font-bold text-gray-900 dark:text-white">{skill} Experience</span>
                        <span className="text-primary-start font-medium">{i === 0 ? 'Expert' : 'Intermediate'}</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: i === 0 ? '90%' : '50%' }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full bg-gradient-to-r from-primary-start to-secondary-start rounded-full"
                        />
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Settings' && (
              <div className="max-w-2xl space-y-6">
                <Card>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                    <Key size={20} className="mr-2 text-primary-start" />
                    Security
                  </h3>
                  <form className="space-y-4" onSubmit={(e) => {
                    e.preventDefault();
                    if (newPassword !== confirmPassword) {
                      toast.error("Passwords do not match");
                      return;
                    }
                    toast.success('Password updated successfully');
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                  }}>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-white/80 ml-1">Current Password</label>
                      <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="glass-input w-full" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-white/80 ml-1">New Password</label>
                      <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="glass-input w-full" required minLength={8} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-white/80 ml-1">Confirm New Password</label>
                      <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="glass-input w-full" required />
                    </div>
                    <div className="pt-2">
                      <Button type="submit" variant="primary" className="w-full sm:w-auto">Update Password</Button>
                    </div>
                  </form>
                </Card>

                <Card>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Notification Preferences</h3>
                  <div className="space-y-6">
                    {['Email Notifications', 'SMS Alerts', 'Push Notifications'].map((pref, i) => (
                      <div key={pref} className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-900 dark:text-white font-medium">{pref}</p>
                          <p className="text-slate-500 dark:text-white/40 text-sm">Receive updates via {pref.split(' ')[0].toLowerCase()}</p>
                        </div>
                        <button className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none ${i !== 1 ? 'bg-primary-start' : 'bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/20'}`}>
                          <div className={`absolute top-1 bottom-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${i !== 1 ? 'left-[26px]' : 'left-[4px]'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="border-red-500/30 bg-red-500/5">
                  <h3 className="text-lg font-bold text-red-400 mb-2">Danger Zone</h3>
                  <p className="text-gray-500 dark:text-white/60 text-sm mb-6">Once you delete your account, there is no going back. Please be certain.</p>
                  <Button variant="glass" className="border-red-500/50 text-red-400 hover:bg-red-500/20 w-full md:w-auto">
                    <Trash2 size={16} className="inline mr-2 -mt-1" /> Delete Account
                  </Button>
                </Card>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
