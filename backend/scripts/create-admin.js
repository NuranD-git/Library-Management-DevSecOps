// Run only from a trusted local console against the disposable lab database.
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User.js";
dotenv.config();
const { MONGO_URL, LAB_ADMIN_PASSWORD, LAB_ADMIN_ID, LAB_ADMIN_EMAIL } = process.env;
if (!MONGO_URL || !LAB_ADMIN_ID || !LAB_ADMIN_EMAIL || typeof LAB_ADMIN_PASSWORD !== "string" || LAB_ADMIN_PASSWORD.length < 12 || Buffer.byteLength(LAB_ADMIN_PASSWORD) > 72) throw new Error("Provide fresh local admin credentials via environment.");
await mongoose.connect(MONGO_URL);
try {
  if (await User.exists({ $or: [{ employeeId: LAB_ADMIN_ID }, { email: LAB_ADMIN_EMAIL }] })) throw new Error("Account already exists; no changes made.");
  await User.create({userType:"Staff", userFullName:"Local Lab Administrator", employeeId:LAB_ADMIN_ID, email:LAB_ADMIN_EMAIL, mobileNumber:0, password:await bcrypt.hash(LAB_ADMIN_PASSWORD,12), isAdmin:true});
  console.log("Local lab administrator created.");
} finally { await mongoose.disconnect(); }
