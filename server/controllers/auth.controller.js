import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  try {
    const hash = bcrypt.hashSync(req.body.password, 5);
    const newUser = new User({
      ...req.body,
      password: hash,
    });

    await newUser.save();
    res.status(201).send("User has been created.");
  } catch (err) {
    // Handle duplicate key errors (e.g., username/email already exist)
    if (err?.code === 11000) {
      const conflictedFields = Object.keys(err.keyValue || {});
      const message =
        conflictedFields.length > 0
          ? `${conflictedFields.join(", ")} already exists`
          : "User already exists";
      err.status = 400;
      err.message = message;
      return next(err);
    }
    // Forward validation errors with meaningful message
    if (err?.name === "ValidationError") {
      err.status = 400;
      err.message = err.message || "Validation failed";
      return next(err);
    }
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.body.username });

    if (!user) {
      const error = new Error("User not found!");
      error.status = 404;
      return next(error);
    }

    const isCorrect = bcrypt.compareSync(req.body.password, user.password);
    if (!isCorrect) {
      const error = new Error("Wrong password or username!");
      error.status = 400;
      return next(error);
    }

    const jwtKey = process.env.JWT_KEY || "dev_secret_key";
    const token = jwt.sign(
      {
        id: user._id,
        isSeller: user.isSeller,
      },
      jwtKey
    );

    const { password, ...info } = user._doc;
    res
      .cookie("accessToken", token, {
        httpOnly: true,
      })
      .status(200)
      .send(info);
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res) => {
  res
    .clearCookie("accessToken", {
      sameSite: "none",
      secure: true,
    })
    .status(200)
    .send("User has been logged out.");
};