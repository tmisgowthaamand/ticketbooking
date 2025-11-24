import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Switch } from '../components/ui/switch';
import { ArrowLeft, User, Mail, Phone, Bell, Globe, Lock, HelpCircle, LogOut, ChevronRight, Edit2 } from 'lucide-react';
import { getUser, updateUser } from '../services/api';
import BottomNav from '../components/BottomNav';
import { toast } from 'sonner';

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [userStats, setUserStats] = useState({
    totalTrips: 0,
    totalSpent: 0,
    totalSaved: 0
  });
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('English');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const userData = await getUser();
      setProfile({
        name: userData.name,
        email: userData.email,
        phone: userData.phone
      });
      setUserStats(userData.stats);
      setNotifications(userData.preferences.notifications);
      setLanguage(userData.preferences.language);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      await updateUser(profile);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      fetchUserData();
    } catch (error) {
      toast.error('Error updating profile');
      console.error(error);
    }
  };

  const handleLogout = () => {
    toast.success('Logged out successfully!');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E63946] to-[#F77F00] text-white p-6 pb-24 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <Button
              onClick={() => navigate('/')}
              variant="ghost"
              className="text-white hover:bg-white/20 p-2"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-2xl font-bold">Profile</h1>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="ghost"
              className="text-white hover:bg-white/20 p-2"
            >
              <Edit2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Profile Card */}
      <div className="max-w-4xl mx-auto px-4 -mt-16">
        <Card className="p-6 shadow-xl mb-6">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-[#E63946] to-[#F77F00] flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
              {profile.name.charAt(0)}
            </div>
            {isEditing ? (
              <div className="w-full space-y-4 mt-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Name</label>
                  <Input
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="border-gray-300"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Email</label>
                  <Input
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="border-gray-300"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Phone</label>
                  <Input
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="border-gray-300"
                  />
                </div>
                <Button
                  onClick={handleSaveProfile}
                  className="w-full bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white"
                >
                  Save Changes
                </Button>
              </div>
            ) : (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{profile.name}</h2>
                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <p className="text-sm">{profile.email}</p>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <p className="text-sm">{profile.phone}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-[#E63946]">{userStats.totalTrips}</p>
            <p className="text-xs text-gray-600 mt-1">Trips</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-[#F77F00]">₹{userStats.totalSpent}</p>
            <p className="text-xs text-gray-600 mt-1">Spent</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-[#06A77D]">₹{userStats.totalSaved}</p>
            <p className="text-xs text-gray-600 mt-1">Saved</p>
          </Card>
        </div>

        {/* Settings */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Settings</h3>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E63946]/10 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#E63946]" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Notifications</p>
                  <p className="text-xs text-gray-500">Receive travel updates</p>
                </div>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>
          </Card>

          <Card
            className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300"
            onClick={() => toast.info('Language selection coming soon!')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F77F00]/10 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-[#F77F00]" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Language</p>
                  <p className="text-xs text-gray-500">{language}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>

          <Card
            className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300"
            onClick={() => toast.info('Security settings coming soon!')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#06A77D]/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[#06A77D]" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Security</p>
                  <p className="text-xs text-gray-500">Password & PIN</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>

          <Card
            className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300"
            onClick={() => toast.info('Help & Support coming soon!')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2A9D8F]/10 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-[#2A9D8F]" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Help & Support</p>
                  <p className="text-xs text-gray-500">FAQs & Contact</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>

          <Card
            className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300 bg-red-50 border-red-200"
            onClick={handleLogout}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                  <LogOut className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-semibold text-red-600">Logout</p>
                  <p className="text-xs text-red-500">Sign out of your account</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-red-400" />
            </div>
          </Card>
        </div>

        {/* App Version */}
        <div className="text-center mt-8 mb-4">
          <p className="text-sm text-gray-500">Chennai One v1.0.0</p>
          <p className="text-xs text-gray-400 mt-1">© 2025 CUMTA. All rights reserved.</p>
        </div>
      </div>

      <BottomNav active="profile" />
    </div>
  );
};

export default Profile;