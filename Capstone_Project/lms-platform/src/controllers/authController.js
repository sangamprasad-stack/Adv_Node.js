const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Instructor = require('../models/Instructor');
const { AppError } = require('../middlewares/errorHandler');

// helper to sign tokens
const signTokens = (payload) => {
  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRES,
  });
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRES,
  });
  return { accessToken, refreshToken };
};

// REGISTER
exports.register = async (req, res, next) => {
  try {
    const { role, name, email, password, batch, expertise } = req.body;

    let user;
    if (role === 'student') {
      user = await Student.create({ name, email, password, batch });
    } else if (role === 'instructor') {
      user = await Instructor.create({ name, email, password, expertise });
    } else {
      throw new AppError('Invalid role. Must be student or instructor', 400);
    }

    const tokens = signTokens({ sub: user._id, role, email: user.email });
    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: tokens,
    });
  } catch (err) {
    next(err);
  }
};

// LOGIN
exports.login = async (req, res, next) => {
  try {
    const { role, email, password } = req.body;

    let user;
    if (role === 'student') {
      user = await Student.findOne({ email });
    } else if (role === 'instructor') {
      user = await Instructor.findOne({ email });
    } else {
      return next(new AppError('Invalid role. Must be student or instructor', 400));
    }

    if (!user) return next(new AppError('Invalid email or password', 401));

    const ok = await user.comparePassword(password);
    if (!ok) return next(new AppError('Invalid email or password', 401));

    const tokens = signTokens({ sub: user._id, role, email: user.email });
    res.json({ success: true, message: 'Login successful', data: tokens });
  } catch (err) {
    next(err);
  }
};

// REFRESH TOKEN
exports.refresh = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) throw new AppError('Refresh token required', 400);

    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const accessToken = jwt.sign(
      { sub: payload.sub, role: payload.role, email: payload.email },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRY }
    );

    res.json({ success: true, data: { accessToken } });
  } catch (err) {
    next(new AppError('Invalid refresh token', 401));
  }
};