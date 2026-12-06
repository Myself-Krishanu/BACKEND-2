// import jwt from "jsonwebtoken"
const jwt = require("jsonwebtoken");
const express = require("express");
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

app.post("/api/auth/register", (req, res) => {
  const { email, name, password } = req.body;

  const token = jwt.sign(
    {
      email,
      name,
    },
    jwtSecret,
  );
  res.status(201).json({
    message:"User created successfully",
    data:{
        user:{
            email,name
        },
        token
    }
  })
});

module.exports = app;
