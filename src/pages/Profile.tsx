import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  Clock, 
  CheckCircle,
  Edit2,
  Save,
  X,
  Plus,
  Trash2,
  Moon,
  Sun,
  Bell,
  Shield,
  LogOut,
  Camera
} from 'lucide-react';
import toast from 'react-hot-toast';

export function Profile() {
  const { user, updateUser, changePassword, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    bio: ''
  });
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const availableSkills = [
    'First Aid', 'CPR', 'Medical', 'Fire Fighting', 
    'Search & Rescue', 'Logistics', 'Communication', 'Driving'
  ];

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        bio: user.bio || ''
      });
      setSkills(user.skills || []);
      setIsAvailable(user.isAvailable ?? true);
    }
  }, [user]);

  const handleSave = () => {
    updateUser({
      ...user,
      name: formData.fullName,
      phone: formData.phone,
      address: formData.address,
      bio: formData.bio,
      skills: skills,
      isAvailable: isAvailable
    });
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill('');
      toast.success(`${newSkill} added to your skills`);
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
    toast.success(`${skill} removed from your skills`);
  };

  const handlePasswordChange = () => {
    if (passwordData.new !== passwordData.confirm) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordData.new.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    changePassword(passwordData.current, passwordData.new);
    setShowPasswordModal(false);
    setPasswordData({ current: '', new: '', confirm: '' });
  };

  // Stats data
  const stats = {
    tasksCompleted: 24,
    hoursVolunteered: 156,
    rating: 4.8,
    rank: 3
  };

  // Activity data
  const activities = [
    { id: 1, action: 'Completed "Medical Supply" task', date: '2 hours ago', type: 'task' },
    { id: 2, action: 'Joined as volunteer', date: '2 days ago', type: 'join' },
    { id: 3, action: 'Earned "First Aid Expert" badge', date: '3 days ago', type: 'badge' },
    { id: 4, action: 'Assigned to "Food Distribution"', date: '1 week ago', type: 'assignment' }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Cover Photo & Avatar */}
      <div className="relative">
        <div className="h-48 rounded-2xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-indigo-500/20 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="absolute -bottom-12 left-6">
          <div className="relative">
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center shadow-xl border-4 border-white/20">
              <span className="text-4xl font-bold text-white">
                {user?.name?.charAt(0) || 'A'}
              </span>
            </div>
            <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-all">
              <Camera size={14} className="text-white" />
            </button>
          </div>
        </div>

        {/* Edit Button */}
        <div className="absolute top-4 right-4">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur border border-white/20 
                       text-white hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Edit2 size={16} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur border border-white/20 
                         text-white hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <X size={16} />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 
                         text-white hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Profile Info */}
      <div className="pt-16 px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {isEditing ? (
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="text-2xl font-bold bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-white"
              />
            ) : (
              <h1 className="text-2xl font-bold dark:text-white text-gray-900">{formData.fullName}</h1>
            )}
            <div className="flex items-center gap-2 mt-1">
              <Mail size={14} className="dark:text-white/40 text-gray-500" />
              <span className="dark:text-white/60 text-gray-500 text-sm">{user?.email}</span>
            </div>
          </div>
          
          {/* Availability Toggle */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 backdrop-blur border border-white/10">
            <div className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="dark:text-white/80 text-gray-700 text-sm">Available for tasks</span>
            <button
              onClick={() => setIsAvailable(!isAvailable)}
              className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                isAvailable ? 'bg-green-500' : 'bg-gray-500'
              }`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${
                isAvailable ? 'left-7' : 'left-1'
              }`}></div>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 border-b border-white/10">
        <div className="flex gap-6">
          {['overview', 'skills', 'activity', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-1 capitalize transition-all relative ${
                activeTab === tab 
                  ? 'text-purple-400' 
                  : 'dark:text-white/60 text-gray-500 hover:text-white/80'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-6 pb-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: CheckCircle, label: 'Tasks Completed', value: stats.tasksCompleted, color: 'text-green-500' },
                { icon: Clock, label: 'Hours Volunteered', value: stats.hoursVolunteered, color: 'text-blue-500' },
                { icon: Award, label: 'Rating', value: `${stats.rating} ⭐`, color: 'text-yellow-500' },
                { icon: Award, label: 'Rank', value: `#${stats.rank}`, color: 'text-purple-500' }
              ].map((stat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10 text-center">
                  <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                  <div className="text-2xl font-bold dark:text-white text-gray-900">{stat.value}</div>
                  <div className="text-xs dark:text-white/40 text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Bio Section */}
            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10">
              <h3 className="font-semibold dark:text-white text-gray-900 mb-2">About Me</h3>
              {isEditing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  rows={3}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/40 resize-none"
                />
              ) : (
                <p className="dark:text-white/60 text-gray-600">
                  {formData.bio || 'No bio added yet. Click Edit Profile to add one.'}
                </p>
              )}
            </div>

            {/* Location */}
            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10">
              <h3 className="font-semibold dark:text-white text-gray-900 mb-2 flex items-center gap-2">
                <MapPin size={16} className="text-purple-400" />
                Location
              </h3>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Your address"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/40"
                />
              ) : (
                <p className="dark:text-white/60 text-gray-600">{formData.address || 'No location set'}</p>
              )}
            </div>

            {/* Contact */}
            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10">
              <h3 className="font-semibold dark:text-white text-gray-900 mb-2 flex items-center gap-2">
                <Phone size={16} className="text-purple-400" />
                Contact
              </h3>
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Phone number"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/40"
                />
              ) : (
                <p className="dark:text-white/60 text-gray-600">{formData.phone || 'No phone number added'}</p>
              )}
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10">
              <h3 className="font-semibold dark:text-white text-gray-900 mb-4">Your Skills</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-sm flex items-center gap-2">
                    {skill}
                    {isEditing && (
                      <button onClick={() => removeSkill(skill)} className="hover:text-red-400">
                        <X size={14} />
                      </button>
                    )}
                  </span>
                ))}
                {skills.length === 0 && (
                  <p className="dark:text-white/40 text-gray-500 text-sm">No skills added yet</p>
                )}
              </div>
              
              {isEditing && (
                <div className="flex gap-2 mt-4">
                  <select
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="">Select a skill...</option>
                    {availableSkills.filter(s => !skills.includes(s)).map(skill => (
                      <option key={skill} value={skill}>{skill}</option>
                    ))}
                  </select>
                  <button
                    onClick={addSkill}
                    disabled={!newSkill}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:shadow-lg disabled:opacity-50"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10">
              <h3 className="font-semibold dark:text-white text-gray-900 mb-4">Recommended Skills</h3>
              <div className="flex flex-wrap gap-2">
                {availableSkills.filter(s => !skills.includes(s)).slice(0, 6).map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-white/10 border border-white/10 dark:text-white/60 text-gray-600 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="space-y-3">
            {activities.map((activity) => (
              <div key={activity.id} className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10 flex items-center justify-between">
                <div>
                  <p className="dark:text-white text-gray-900">{activity.action}</p>
                  <p className="text-xs dark:text-white/40 text-gray-500 mt-1">{activity.date}</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              </div>
            ))}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10">
              <h3 className="font-semibold dark:text-white text-gray-900 mb-4">Appearance</h3>
              <button
                onClick={toggleDarkMode}
                className="flex items-center justify-between w-full p-3 rounded-lg bg-white/10 border border-white/20"
              >
                <div className="flex items-center gap-3">
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                  <span className="dark:text-white text-gray-900">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </div>
                <span className="text-xs dark:text-white/40 text-gray-500">Click to toggle</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-white/10">
              <h3 className="font-semibold dark:text-white text-gray-900 mb-4">Security</h3>
              <button
                onClick={() => setShowPasswordModal(true)}
                className="flex items-center justify-between w-full p-3 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="flex items-center gap-3">
                  <Shield size={20} />
                  <span className="dark:text-white text-gray-900">Change Password</span>
                </div>
                <span className="text-xs dark:text-white/40 text-gray-500">Click to update</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white/5 backdrop-blur border border-red-500/30">
              <h3 className="font-semibold text-red-400 mb-4">Danger Zone</h3>
              <button
                onClick={logout}
                className="flex items-center justify-between w-full p-3 rounded-lg bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 transition-all"
              >
                <div className="flex items-center gap-3">
                  <LogOut size={20} className="text-red-400" />
                  <span className="text-red-400">Logout</span>
                </div>
                <span className="text-xs text-red-400/60">Sign out of your account</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full p-6 rounded-2xl bg-gray-900 border border-white/10">
            <h2 className="text-xl font-bold text-white mb-4">Change Password</h2>
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Current Password"
                value={passwordData.current}
                onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/40"
              />
              <input
                type="password"
                placeholder="New Password (min 6 characters)"
                value={passwordData.new}
                onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/40"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                value={passwordData.confirm}
                onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/40"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowPasswordModal(false)}
                className="flex-1 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white"
              >
                Cancel
              </button>
              <button
                onClick={handlePasswordChange}
                className="flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
