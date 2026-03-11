const emailValidation = require("../helpers/emailValidation");
const userSchema = require("../model/userSchema");
const bcrypt = require("bcrypt");

async function loginController(req, res) {
  const { email, password } = req.body;
  if (!email) {
    return res.json({
      error: "Email Is Required",
    });
  }

  if (!password) {
    return res.json({
      error: "Password Is Required",
    });
  }

  if (!emailValidation(email)) {
    return res.json({
      error: "Email Format Issue",
    });
  }
  const duplicateUser = await userSchema.findOne({ email });

  console.log(duplicateUser);

  if (!duplicateUser.isVerified) {
    return res.json({
      error: "User Is Not Verified",
    });
  } else {
    bcrypt.compare(password, duplicateUser.password, function (err, result) {
      if (result) {
        return res.status(200).json({
          message: "User Verified",
        });
      } else {
        return res.json({
          messege: "Password Not Matched",
        });
      }
    });
    req.session.isAuth = true;
    req.session.userSchema = {
      id: duplicateUser.id,
      email: duplicateUser.email,
      firstName: duplicateUser.firstName,
    };
  }
}
function logoutController(req, res) {
  req.session.destroy(function (err) {
    if (err) {
      return res.json({
        messege: "Something Wrong",
      });
    } else {
      return res.json({
        messege: "Logout Successfully Done",
      });
    }
  });
}

function dashboardController(req, res) {
  return res.status(200).json({
    messege: "Welcome To Dashboard",
  });
}

module.exports = { loginController, dashboardController, logoutController };
