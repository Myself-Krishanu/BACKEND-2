import jwt from "jsonwebtoken";
import express from "express";
import userModel from "./models/user.model.js";
import { authenticate } from "./middleware/auth.middleware.js";
const app = express();
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET environment variable is required");
}

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to authentication API",
  });
});

app.post("/api/auth/register", async (req, res) => {
  const { email, name, password } = req.body;

  const user = await userModel.create({
    email,
    name,
    password,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    jwtSecret,
  );
  res.status(201).json({
    message: "User created successfully",
    data: {
      user: {
        email,
        name,
        id: user._id,
      },
      token,
    },
  });
});

app.get("/api/auth/me", authenticate, async (req, res) => {
  res.status(200).json({
    message: "User found successfully",
    data: req.user,
  });
});
export default app;
