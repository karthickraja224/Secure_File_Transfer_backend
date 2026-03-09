const authService = require("./auth.service");

exports.register = async (req, res) => {
  try {

    const user = await authService.registerUser(req.body);

    res.status(201).json({
      message: "User registered successfully",
      user
    });

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }
};

exports.login = async (req, res) => {
  try {

    const data = await authService.loginUser(req.body);

    res.json({
      message: "Login successful",
      token: data.token,
      user: data.user
    });

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }
};