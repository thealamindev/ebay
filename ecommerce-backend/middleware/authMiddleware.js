function authMiddleware(req, res, next) {
  if (req.session.isAuth) {
    next();
  } else {
    return res.json({
      messege: "Unauthoized Acces",
    });
  }
}
module.exports = authMiddleware;
