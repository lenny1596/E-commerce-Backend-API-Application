import jwt from "jsonwebtoken";

export const jwtAuth = (req, res, next) => {
  // fetch token
  const token = req.cookies?.token;

  // throw error if there is no token
  if (!token) {
    return res.status(401).json({ error: "Unauthorized. No token" });
  }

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
