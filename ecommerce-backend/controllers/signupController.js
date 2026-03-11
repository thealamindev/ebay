const express = require("express");
const userSchema = require("../model/userSchema");
const emailValidation = require("../helpers/emailValidation");
const router = express.Router();
const bcrypt = require("bcrypt");
const crypto = require("node:crypto");
const emailVerification = require("../helpers/emailVerification");
async function signupController(req, res) {
  const { firstName, lastName, email, password } = req.body;
  if (!firstName || !lastName) {
    return res.json({
      message: "Error: First Last Name Requiered",
    });
  }
  if (!email) {
    return res.json({
      message: "Error: Email Requiered",
    });
  }
  if (!password) {
    return res.json({
      message: "Error: Password Requiered",
    });
  }
  if (!emailValidation(email)) {
    return res.json({
      message: "Error: Email Format is no correct",
    });
  }

  const duplicateEmail = await userSchema.findOne({ email });

  if (duplicateEmail) {
    return res.json({
      message: "Duplicate Email",
    });
  }

  const otp = crypto.randomInt(100000, 999999).toString();
  const expireOtp = new Date(Date.now() + 10 * 60 * 1000);

  bcrypt.hash(password, 10, function (err, hash) {
    const users = userSchema({
      firstName,
      lastName,
      email,
      password: hash,
      otp: otp,
      expireOtp: expireOtp,
    });
    emailVerification(email, otp);
    users.save();
    res.json({
      messege: "Data Send",
    });
  });
}

module.exports = signupController;
