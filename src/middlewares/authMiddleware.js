import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
  
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "Admin123");
     console.log("Token Decoded Data:", decoded);
     const userIdToFind = decoded.userId || decoded.id;
      const user = await User.findById(userIdToFind).select("-password");

      if (!user) {
        console.log(" User ID database mein nahi mili!");
        return res.status(401).json({ message: "User not found" });
      }
if (user.role.toLowerCase() !== "admin") {
        console.log("User admin nahi hai. Role:", user.role);
        return res.status(403).json({ message: "Access denied: Admins only" });
      }

      req.user = user;
      next();
    } else {
      return res.status(401).json({ message: "No token, authorization denied" });
    }
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    res.status(401).json({ message: "Token is not valid or expired" });
  }
};