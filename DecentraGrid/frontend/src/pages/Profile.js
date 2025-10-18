import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useWeb3 } from '../contexts/Web3Context';
import { User, Mail, MapPin, Zap, Edit, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { account, balance } = useWeb3();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    userType: user?.userType || 'consumer',
    profile: {
      firstName: user?.profile?.firstName || '',
      lastName: user?.profile?.lastName || '',
      location: user?.profile?.location || '',
      bio: user?.profile?.bio || ''
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('profile.')) {
      const profileField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          [profileField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSave = async () => {
    try {
      const result = await updateProfile(formData);
      if (result.success) {
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Update profile error:', error);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      email: user?.email || '',
      userType: user?.userType || 'consumer',
      profile: {
        firstName: user?.profile?.firstName || '',
        lastName: user?.profile?.lastName || '',
        location: user?.profile?.location || '',
        bio: user?.profile?.bio || ''
      }
    });
    setIsEditing(false);
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your profile</h2>
        <p className="text-gray-600">Connect your wallet and sign in to access your profile.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-2">Manage your account information and preferences</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="btn-secondary flex items-center space-x-2"
        >
          <Edit className="h-4 w-4" />
          <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
        </button>
      </div>

      {/* Profile Overview */}
      <div className="card">
        <div className="flex items-center space-x-6">
          <div className="p-4 bg-blue-100 rounded-full">
            <User className="h-12 w-12 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">
              {user.profile?.firstName && user.profile?.lastName 
                ? `${user.profile.firstName} ${user.profile.lastName}`
                : user.username
              }
            </h2>
            <p className="text-gray-600">@{user.username}</p>
            <div className="flex items-center space-x-4 mt-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                user.userType === 'producer' ? 'bg-green-100 text-green-800' :
                user.userType === 'consumer' ? 'bg-blue-100 text-blue-800' :
                'bg-purple-100 text-purple-800'
              }`}>
                {user.userType.charAt(0).toUpperCase() + user.userType.slice(1)}
              </span>
              <span className="text-sm text-gray-600">
                Member since {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Information */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Wallet Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Wallet Address</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={account || user.walletAddress}
                readOnly
                className="input-field bg-gray-50"
              />
              <button
                onClick={() => navigator.clipboard.writeText(account || user.walletAddress)}
                className="btn-secondary"
              >
                Copy
              </button>
            </div>
          </div>
          <div>
            <label className="label">EToken Balance</label>
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-yellow-500" />
              <span className="text-lg font-medium">{balance} EGT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Information */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Profile Information</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <User className="h-4 w-4 inline mr-1" />
                Username
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-900">{user.username}</p>
              )}
            </div>
            
            <div>
              <label className="label">
                <Mail className="h-4 w-4 inline mr-1" />
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-900">{user.email}</p>
              )}
            </div>
          </div>

          <div>
            <label className="label">User Type</label>
            {isEditing ? (
              <select
                name="userType"
                value={formData.userType}
                onChange={handleInputChange}
                className="input-field"
              >
                <option value="consumer">Consumer</option>
                <option value="producer">Producer</option>
                <option value="both">Both</option>
              </select>
            ) : (
              <p className="text-gray-900 capitalize">{user.userType}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">First Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="profile.firstName"
                  value={formData.profile.firstName}
                  onChange={handleInputChange}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-900">{user.profile?.firstName || 'Not set'}</p>
              )}
            </div>
            
            <div>
              <label className="label">Last Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="profile.lastName"
                  value={formData.profile.lastName}
                  onChange={handleInputChange}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-900">{user.profile?.lastName || 'Not set'}</p>
              )}
            </div>
          </div>

          <div>
            <label className="label">
              <MapPin className="h-4 w-4 inline mr-1" />
              Location
            </label>
            {isEditing ? (
              <input
                type="text"
                name="profile.location"
                value={formData.profile.location}
                onChange={handleInputChange}
                className="input-field"
              />
            ) : (
              <p className="text-gray-900">{user.profile?.location || 'Not set'}</p>
            )}
          </div>

          <div>
            <label className="label">Bio</label>
            {isEditing ? (
              <textarea
                name="profile.bio"
                value={formData.profile.bio}
                onChange={handleInputChange}
                rows={3}
                className="input-field"
              />
            ) : (
              <p className="text-gray-900">{user.profile?.bio || 'No bio available'}</p>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex space-x-4 mt-6">
            <button
              onClick={handleSave}
              className="btn-primary flex items-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
            <button
              onClick={handleCancel}
              className="btn-secondary flex items-center space-x-2"
            >
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </button>
          </div>
        )}
      </div>

      {/* Energy Statistics */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Energy Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {user.energyStats?.totalProduced || 0}
            </p>
            <p className="text-sm text-gray-600">Total Produced (kWh)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">
              {user.energyStats?.totalConsumed || 0}
            </p>
            <p className="text-sm text-gray-600">Total Consumed (kWh)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {user.energyStats?.totalSold || 0}
            </p>
            <p className="text-sm text-gray-600">Total Sold (kWh)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">
              {user.energyStats?.totalPurchased || 0}
            </p>
            <p className="text-sm text-gray-600">Total Purchased (kWh)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
