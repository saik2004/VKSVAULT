const crypto = require("crypto");

module.exports = (req, res, next) => {
  const pin = String(process.env.APP_PIN || "");
  const given = String(req.header("x-app-pin") || "");
  const ok =
    pin &&
    given.length === pin.length &&
    crypto.timingSafeEqual(Buffer.from(given), Buffer.from(pin));
  if (!ok) return res.status(401).json({ message: "Wrong PIN" });
  next();
};