import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";


//REGISTER
export const registerUser = async (req, res) => {
  try {
    const { username, email, password, city } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide name, email and password" });
    }

    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = await User.findOne({ email: normalizedEmail, });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email already registered" });
    }

    const user = await User.create({ 
      username: username.trim(), 
      email: normalizedEmail,
      password, 
      city, });

    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      city: user.city,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide email and password" });
    }

    const user = await User.findOne({ email:email.toLowerCase() });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      city: user.city,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET LOGGED-IN USER
export const getMe = async (req, res) => {
  res.json(req.user);
};
