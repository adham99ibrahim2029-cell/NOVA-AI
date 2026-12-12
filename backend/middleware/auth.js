
const crypto = require("crypto");

function authenticate(req, res, next) {
  const apiKey = req.headers["x-api-key"];
  const serverKey = process.env.NOVA_API_KEY;

  if (!serverKey) {
    return res.status(503).json({
      success: false,
      error: "Authentication is not configured"
    });
  }

  if (!apiKey || typeof apiKey !== "string") {
    return res.status(401).json({
      success: false,
      error: "API key required"
    });
  }

  const supplied = Buffer.from(apiKey);
  const expected = Buffer.from(serverKey);

  if (
    supplied.length !== expected.length ||
    !crypto.timingSafeEqual(supplied, expected)
  ) {
    return res.status(403).json({
      success: false,
      error: "Invalid API key"
    });
  }

  next();
}

module.exports = authenticate;
