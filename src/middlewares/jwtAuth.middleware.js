import jwt from "jsonwebtoken";

export const jwtAuth = (req, res, next) => {
  let token = null;

  // fetch token from authorization first, then cookies too
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (authHeader) {
    token = authHeader;
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  // if no token
  if (!token) {
    return res
      .status(401)
      .json({ error: "Unauthorized. No Bearer token found" });
  }

  // verify token
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    // attach token payload to req.user
    req.user = payload;
  } catch (error) {
    console.log(error);
    return res.status(401).json({ error: "Unauthorized. Invalid token" });
  }

  // call next middleware
  next();
};
