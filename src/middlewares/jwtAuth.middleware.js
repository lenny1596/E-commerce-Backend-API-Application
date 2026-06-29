import jwt from "jsonwebtoken";

export const jwtAuth = (req, res, next) => {
  // read token from header
  const token = req.headers["authorization"];

  // throw error if there is no token
  if (!token) return res.status(401).json({ error: "Unauthorized. No token" });

  // verify token
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    console.log(payload);
  } catch (error) {
    // throw error if token is invalid
    return res.status(401).json({ error: "Unauthorized. Invalid token" });
    console.error(error);
  }

  // call next
  next();
};
