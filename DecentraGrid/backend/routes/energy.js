const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Get energy statistics for a user
router.get('/stats/:userId', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      energyStats: user.energyStats,
      userType: user.userType
    });
  } catch (error) {
    console.error('Stats fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update energy statistics after transaction
router.put('/stats/:userId', authenticateToken, async (req, res) => {
  try {
    const { type, amount } = req.body; // type: 'produced', 'consumed', 'sold', 'purchased'
    
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Update the appropriate stat
    switch (type) {
      case 'produced':
        user.energyStats.totalProduced += amount;
        break;
      case 'consumed':
        user.energyStats.totalConsumed += amount;
        break;
      case 'sold':
        user.energyStats.totalSold += amount;
        break;
      case 'purchased':
        user.energyStats.totalPurchased += amount;
        break;
      default:
        return res.status(400).json({ error: 'Invalid stat type' });
    }

    await user.save();

    res.json({
      message: 'Energy stats updated successfully',
      energyStats: user.energyStats
    });
  } catch (error) {
    console.error('Stats update error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get energy market overview
router.get('/market-overview', async (req, res) => {
  try {
    const users = await User.find({});
    
    const overview = {
      totalUsers: users.length,
      totalProducers: users.filter(u => u.userType === 'producer' || u.userType === 'both').length,
      totalConsumers: users.filter(u => u.userType === 'consumer' || u.userType === 'both').length,
      totalEnergyProduced: users.reduce((sum, u) => sum + u.energyStats.totalProduced, 0),
      totalEnergyConsumed: users.reduce((sum, u) => sum + u.energyStats.totalConsumed, 0),
      totalEnergySold: users.reduce((sum, u) => sum + u.energyStats.totalSold, 0),
      totalEnergyPurchased: users.reduce((sum, u) => sum + u.energyStats.totalPurchased, 0)
    };

    res.json({ overview });
  } catch (error) {
    console.error('Market overview error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get top producers
router.get('/top-producers', async (req, res) => {
  try {
    const producers = await User.find({
      userType: { $in: ['producer', 'both'] }
    }).sort({ 'energyStats.totalProduced': -1 }).limit(10);

    const topProducers = producers.map(user => ({
      username: user.username,
      walletAddress: user.walletAddress,
      totalProduced: user.energyStats.totalProduced,
      totalSold: user.energyStats.totalSold,
      profile: user.profile
    }));

    res.json({ topProducers });
  } catch (error) {
    console.error('Top producers error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get top consumers
router.get('/top-consumers', async (req, res) => {
  try {
    const consumers = await User.find({
      userType: { $in: ['consumer', 'both'] }
    }).sort({ 'energyStats.totalConsumed': -1 }).limit(10);

    const topConsumers = consumers.map(user => ({
      username: user.username,
      walletAddress: user.walletAddress,
      totalConsumed: user.energyStats.totalConsumed,
      totalPurchased: user.energyStats.totalPurchased,
      profile: user.profile
    }));

    res.json({ topConsumers });
  } catch (error) {
    console.error('Top consumers error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
