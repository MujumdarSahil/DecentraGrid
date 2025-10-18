const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  walletAddress: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  userType: {
    type: String,
    enum: ['producer', 'consumer', 'both'],
    default: 'consumer'
  },
  profile: {
    firstName: String,
    lastName: String,
    location: String,
    bio: String,
    avatar: String
  },
  energyStats: {
    totalProduced: { type: Number, default: 0 },
    totalConsumed: { type: Number, default: 0 },
    totalSold: { type: Number, default: 0 },
    totalPurchased: { type: Number, default: 0 }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('User', userSchema);
