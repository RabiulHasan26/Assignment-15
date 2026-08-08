const dashboard = (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to your dashboard.',
  });
};

module.exports = {
  dashboard,
};
