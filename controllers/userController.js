const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");




exports.registerUser = async (req, res) => {
    try {
      const { us, pa } = req.body;
      
      
      const existingUser = await User.findOne({ us });
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }
      
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(pa, salt);
      

      const newUser = new User({ us, pa: hashedPassword });
      await newUser.save();
      
      res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
      res.status(500).json({ message: "Registration error", error });
    }
  };

exports.loginUser = async (req, res) => {
  try {
    const { us, pa } = req.body;
    const user = await User.findOne({ us });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(pa, user.pa);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { id: user._id, us: user.us },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    req.session.token = token;
    return res.status(200).json({
      message: "Login successful",
      token
    });
  } catch (error) {
    return res.status(500).json({ message: "Login error", error: error.message });
  }
};