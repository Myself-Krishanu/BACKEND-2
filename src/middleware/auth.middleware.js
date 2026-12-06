import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

export const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if(!token){
        return res.status(401).json({
            message:"Token not found"
        })
    }

    const data = jwt.decode(token);
    const user = await userModel.findById(data.id);
    req.user = user
    next()

  } catch (error) {
    console.log("Error occur,",error)
    res.status(500).json({
        message:"Error occur while fetching user data."
    })
  }
};
