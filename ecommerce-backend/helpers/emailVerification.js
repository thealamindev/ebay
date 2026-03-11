const nodemailer = require("nodemailer");

async function emailVerification(email, otp) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    secure: false,
    auth: {
      user: "mr.alamin.dev@gmail.com",
      pass: "ivosjxtdvpocuifu",
    },
  });
  const info = await transporter.sendMail({
    from: '"Mern Ecom:" <mr.alamin.dev@gmail.com>',
    to: email,
    subject: "OTP",
    text: "OTP Verification",
    html: `<h1>Your OTP Is: ${otp} </h1>`,
  });
}

module.exports = emailVerification;
