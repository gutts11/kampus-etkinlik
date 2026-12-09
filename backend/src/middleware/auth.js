import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      error: { message: "Authorization token required" },
    });
  }

  const token = header.slice(7).trim();
  if (!token) {
    return res.status(401).json({
      error: { message: "Authorization token required" },
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload || typeof payload !== "object" || !payload.sub) {
      return res.status(401).json({
        error: { message: "Invalid token" },
      });
    }
    req.user = { id: String(payload.sub) };
    next();
  } catch (_err) {
    return res.status(401).json({
      error: { message: "Invalid or expired token" },
    });
  }
}
