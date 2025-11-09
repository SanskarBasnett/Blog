const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

// Register a new user

const register = async (req, res) => {

  try {

    const { username, email, password } = req.body;



    // const username=req.body.username;

    // const email=req.body.email;

    // const password=req.body.password;





    if (!username || !email || !password) {

      return res.status(400).json({ error: "All fields are required" });

    }



    // list of status codes:

    // 200: OK

    // 201: Created

    // 400: Bad Request

    // 401: Unauthorized

    // 403: Forbidden

    // 404: Not Found

    // 500: Internal Server Error



  



    // Check if user already exists by email

    const existingUser = await User.findOne({ email:email });

    if (existingUser) {

      return res.status(400).json({ error: "User already exists" });

    }



    const user = new User({

      username,

      email,

      password,

    });



    await user.save();







    // Never send back password
    const userData = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    res.status(201).json({ message: "User registered successfully", user: userData });

  } catch (error) {

    console.error("Error registering user:", error);

    res.status(500).json({ error: "Server error. Please try again later." });

  }

};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find user by email and include password
    const user = await User.findOne({ email }).select("+password");
    
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: process.env.JWT_EXPIRATION || "7d" }
    );

    // Return user data without password
    const userData = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    res.status(200).json({
      message: "Login successful",
      token,
      user: userData,
    });
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
};

// export the controller functions

module.exports = { register, login };

