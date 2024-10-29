import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const registerUser = asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  console.log(username);
  if (!username) {
    return res.status(400).json({
      message: "Username Is required ",
    });
  }
  if (username.trim() === "") {
    return res
      .status(400)
      .json({ message: "Username cannot be empty string " });
  }
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.status(400).json({ message: "Usr already exists with " });
  }

  const user = await User.create({
    username: username.toLowerCase(),
    password,
  });

  const createdUser = await User.findById(user._id).select("-refreshToken");

  if (!createdUser) {
    res.status(500).json({
      message: " internal server error try again later",
    });
  }

  return res.status(201).json({
    message: "User Created Successfully ",
    createdUser,
  });
});

const login = asyncHandler(async (req, res) => {
  // validation
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({
      message: " Fields cannot be empty or they are required !!!!",
    });
  }

  const user = await User.findOne({ username });
  if (!username) {
    res.status(400).json({
      message: " user not existed in database ",
    });
  }
  const isPasswordValid = await user.isPasswordCorrect(password);

  if (!isPasswordValid) {
    res.status(400).json({
      message: " Incorrect password ",
    });
  }
  const loggedInUser = await User.findById(user._id);
  const options = {
    httpOnly: true,
    secure: true,
  };

  return res.status(200).cookie("token", "token", options).json({
    user: loggedInUser,
    message: "userLogged In Successfully ",
  });
});

export { registerUser, login };
