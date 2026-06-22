const basicAuth = (req, res, next) => {
  const auth = req.headers.authorization;

  if (!auth) {
    return res.status(401).json({
      success: false,
      message: 'No authorization header provided',
    });
  }

  const parts = auth.split(' ');

  if (parts.length !== 2 || parts[0] !== 'Basic') {
    return res.status(401).json({
      success: false,
      message: 'Invalid authorization format. Use "Basic <credentials>"',
    });
  }

  const credentials = Buffer.from(parts[1], 'base64').toString('utf-8');
  const [username, password] = credentials.split(':');

  const validUsername = process.env.BASIC_AUTH_USERNAME || 'admin';
  const validPassword = process.env.BASIC_AUTH_PASSWORD || 'password123';

  if (username === validUsername && password === validPassword) {
    next();
  } else {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials',
    });
  }
};

module.exports = basicAuth;
