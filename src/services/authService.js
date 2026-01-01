const User = require('../models/User');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

const registerUser = async (data) => {
  console.log('Register attempt with data:', data);
  
  const userExists = await User.findOne({ email: data.email });
  if (userExists) throw new Error('User already exists');

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    ...data,
    password: hashedPassword
  });

  console.log('User created successfully:', user._id);
  
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id)
  };
};

const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid email or password');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid email or password');

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id)
  };
};

module.exports = {
  registerUser,
  loginUser
};
