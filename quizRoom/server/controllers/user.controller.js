import bcrypt from "bcryptjs";
import User from "../models/user.modal.js";
import { generateJWT } from "../utilities/jwt.js";
import { verifyTokenMiddleware } from "../middlewares/authMiddleware.js";

const createUserController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashPass = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashPass,
    });
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found!",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials!",
      });
    }

    const token = generateJWT({
      id: user._id,
      email: user.email,
      name: user.name,
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // ⚠️ false for localhost, true in production
      sameSite: "Lax", // or "None" if secure is true
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(200).json({
      status: "success",
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

const getUserController = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(404).json({
        message: "User not found!",
      });
    }
    res.status(200).json({
      status: "success",
      user,
    });
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

export { createUserController, loginController, getUserController };
