import User from "./User.js";
import bcrypt from "bcrypt";
import generateToken from "../../utils/generateToken.js";

const RegisterUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "all fields are required" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log("email exists");
      return res.status(400).json({ message: "email already exists" });
    }

    const userdata = await User.create({ username, email, password });
    if (userdata) {
      const token = generateToken(userdata._id);
      return res.status(201).json({
        messgage: "user registerd successfully",
        userId: userdata?._id,
        token: token,
      });
    }

    console.log(userdata);
  } catch (error) {
    console.log("user registration error", error.message);
    return res.status(400).json({ message: error.message });
  }
};

const LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "all fields are required" });
    }

    const userdata = await User.findOne({ email });
    const isPasswordMatch = await bcrypt.compare(password, userdata?.password);
    if (!userdata || !isPasswordMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = generateToken(userdata._id);

    return res.status(200).json({
      message: "login successful",
      userId: userdata?._id,
      token: token,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    return res.status(200).json({ message: "user found", user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export { RegisterUser, LoginUser, getCurrentUser };
