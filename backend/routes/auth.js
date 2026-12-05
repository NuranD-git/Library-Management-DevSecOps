import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import authenticate, { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

/* User Registration */
router.post("/register", authenticate, requireAdmin, async (req, res) => {
  try {
    if (typeof req.body.password !== "string" || req.body.password.length < 12 || Buffer.byteLength(req.body.password) > 72) return res.status(400).json("Invalid password length");
    /* Salting and Hashing the Password */
    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(req.body.password, salt);

    /* Create a new user */
    const newuser = await new User({
      userType: req.body.userType,
      userFullName: req.body.userFullName,
      admissionId: req.body.admissionId,
      employeeId: req.body.employeeId,
      age: req.body.age,
      dob: req.body.dob,
      gender: req.body.gender,
      address: req.body.address,
      mobileNumber: req.body.mobileNumber,
      email: req.body.email,
      password: hashedPass,
      isAdmin: false,
    });

    /* Save User and Return */
    const user = await newuser.save();
    const { password: omitted, ...safeUser } = user.toObject();
    res.status(201).json(safeUser);
  } catch (err) {
    return res.status(400).json("Registration failed");
  }
});

/* User Login */
router.post("/signin", async (req, res) => {
    try {
        const { admissionId, employeeId, password } = req.body;

        // Validate password type
        if (typeof password !== "string") {
            return res.status(400).json("Invalid password");
        }

        let user;

        if (admissionId !== undefined) {
            // Prevent NoSQL operators such as {$ne: ...}
            if (typeof admissionId !== "string") {
                return res.status(400).json("Invalid admission ID");
            }

            user = await User.findOne({ admissionId }).select("+password");
        }
        else if (employeeId !== undefined) {
            // Prevent NoSQL operators such as {$ne: ...}
            if (typeof employeeId !== "string") {
                return res.status(400).json("Invalid employee ID");
            }

            user = await User.findOne({ employeeId }).select("+password");
        }
        else {
            return res.status(400).json(
                "Admission ID or Employee ID is required"
            );
        }

        if (!user) {
            return res.status(401).json("Invalid credentials");
        }

        const validPass = await bcrypt.compare(password, user.password);

        if (!validPass) {
            return res.status(401).json("Invalid credentials");
        }

        // Do not expose the password hash
        const { password: _, ...safeUser } = user._doc;

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "1h" });
        return res.status(200).json({ ...safeUser, token });

    } catch (err) {
        console.error("Sign-in failed");
        return res.status(500).json("Internal server error");
    }
});

export default router;
