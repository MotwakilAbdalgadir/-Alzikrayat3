const bcrypt = require('bcrypt');
const User = require('../models/User');

const SALT_ROUNDS = 10;

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { password, ...rest } = req.body;
    const existing = await User.findOne({ email: rest.email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered' });
    }
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ ...rest, password: hashed });
    res.status(201).json(user); // toJSON strips the password hash
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    // Same message for unknown email and wrong password to avoid user enumeration
    const valid = user && (await bcrypt.compare(password, user.password));
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.status(200).json(user); // public profile only
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
