const asyncHandler = require('../utils/asyncHandler');
const {
  registerUser,
  loginUser,
} = require('../services/authService');
const authService = require('../services/authService');

const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);
  res.status(201).json(user);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await loginUser(email, password);
  res.json(user);
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  await authService.changePassword(
    req.user._id,
    currentPassword,
    newPassword
  );

  res.json({ message: 'Password updated successfully' });
});


module.exports = {
  register,
  login,
  changePassword,
};

