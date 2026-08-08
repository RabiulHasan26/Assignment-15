const jwt = require('jsonwebtoken');

const login = (req, res) => {
  const { username, password } = req.body;

  // Check credentials
  if (username !== 'student' || password !== '123456') {
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password',
    });
  }

  // Access Token
  const accessToken = jwt.sign({ username }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: '15m',
  });

  // Refresh Token
  const refreshToken = jwt.sign(
    { username },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: '7d',
    },
  );

  // Store refresh token in HTTP Only Cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: false,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    success: true,
    message: 'Login successful',
    accessToken,
  });
};

// Logout
const logout = (req, res) => {
  res.clearCookie('refreshToken');

  res.json({
    success: true,
    message: 'Logged out successfully',
  });
};

module.exports = {
  login,
  logout,
};
