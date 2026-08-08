const User = require('../models/User');

exports.getLeaderboard = async (req, res, next) => {
  try {
    const users = await User.find({ isActive: true })
      .select('name email avatar skills projectsCount rating experienceLevel')
      .sort({ projectsCount: -1, rating: -1 })
      .limit(20);

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};