const authService = require("./authService");

exports.signup = async (req, res) => {
  try {
    let user = await authService.signupService(req.body);
    res.status(201).json({
      success: true,
      message: "user registered succesfully",
      data: user,
    });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message, data: null });
  }
};


exports.login = async (req, res) => {
  try {
    const data = await authService.loginService(req.body);
    res.json(data);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};