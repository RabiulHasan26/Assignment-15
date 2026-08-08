const home = (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to User Session API',
  });
};

module.exports = {
  home,
};
