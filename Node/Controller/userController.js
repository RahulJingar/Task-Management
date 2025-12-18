const user = require("../Models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { findById } = require("../Models/taskModel");
const userModel = require("../Models/userModel");
const sk = "sk123";
const saltRound = 10;
const taskModel = require("../Models/taskModel");

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name && !email && !password && !phone) {
      return res.status(401).json("All feilds are required");
    }
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res.status(401).json("user already exist");
    }
    const salt = bcrypt.genSaltSync(saltRound);
    const hash = bcrypt.hashSync(password, salt);
    console.log(hash);
    const data = {
      name,
      email,
      password: hash,
      phone,
    };
    const result = new user(data);
    console.log(result);
    const response = await result.save();
    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await user.findOne({ email });
    console.log("Existing user:", existingUser);
    if (!existingUser) {
      return res.status(400).json("user is not found please sign up first.");
    }
    const isMatch = await bcrypt.compare(password, existingUser.password);
    console.log(isMatch);
    if (!isMatch) {
      return res.status(401).json("Invalid password");
    }
    const token = jwt.sign({ email }, sk, { expiresIn: "1d" });
    console.log("<<<<token<<<", token);
    res
      .status(200)
      .json({ message: "login successful", token: token, email: email });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(501).json({ error: error.message });
  }
};
exports.getUsers = async (req, res) => {
  try {
    const getData = await user.find();
    res.status(200).json(getData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const users = await user.find({ _id: { $ne: loggedInUserId } });
    res.status(200).json(users);
  } catch (error) {
    console.log(">>>>>>error>>>", error);
    res.status(500).json({ message: "something went wrong" });
  }
};
exports.userdetails = async (req, res) => {
  const userId = req.user.id;
  console.log(userId);
  const userdetails = await userModel.findById(userId);
  res.status(200).json(userdetails);
};
exports.resetPassword = async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "old password is incorrect!" });

    const hash = await bcrypt.hash(newPassword, 10);
    const resetPasswords = await userModel.findByIdAndUpdate(user._id, {
      password: hash,
    });

    res
      .status(200)
      .json({ user: resetPasswords, message: "Password reset successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.updateThemeColor = async (req, res) => {
  try {
    const userId = req.user._id;
    const { themeColor } = req.body;
    const user = await userModel.findByIdAndUpdate(
      userId,
      { themeColor },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(501).json({ message: "Error updating theme color", error: err });
  }
};
