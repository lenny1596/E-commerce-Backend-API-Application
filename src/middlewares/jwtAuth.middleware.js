import jwt from "jsonwebtoken";

export const jwtAuth = (req, res, next) => {
  // read token from header
  const authHeader = req.headers["authorization"];

  // throw error if there is no token
  if (!authHeader) {
    return res.status(401).json({ error: "Unauthorized. No token" });
  }

  // extract token
  const token = authHeader.replace("Bearer ", "");

  // verify token
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    console.log(payload);
    req.user = payload;
  } catch (error) {
    // throw error if token is invalid
    console.log(error);
    return res.status(401).json({ error: "Unauthorized. Invalid token" });
  }

  // call next
  next();
};
