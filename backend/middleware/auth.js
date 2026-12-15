//middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');

const requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    
    if (!token) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    let user;
    if (decoded.userId) {
      user = await User.findById(decoded.userId);
      console.log('Authenticated as User:', user?._id);
    } else if (decoded.legalId) {
      user = await LegalEntity.findById(decoded.legalId);
      console.log('Authenticated as LegalEntity:', user?._id);
    }

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({ message: 'Недействительный токен' });
  }
};

module.exports = { requireAuth };