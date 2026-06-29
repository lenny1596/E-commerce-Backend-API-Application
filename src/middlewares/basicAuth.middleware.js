import UserModel from "../features/user/user.model.js";

export const basicAuth = (req, res, next) => {
  // fetch authorization header
  const authHeader = req.headers["authorization"];

  // check if header is present, if not send 401
  if (!authHeader) {
    return res.status(401).send("No authorization detail found");
  }
  console.log(authHeader);

  // extract credentials
  const base64Credentials = authHeader.split(" ")[1];
  console.log(base64Credentials);

  // decode credentials
  const decodedCreds = Buffer.from(base64Credentials, "base64").toString(
    "utf-8",
  );

  console.log(decodedCreds);

  // extract username and password
  const [email, password] = decodedCreds.split(":");

  // check if user exists
  const user = UserModel.getAllUsers().find((user) => {
    return user.email === email && user.password === password;
  });

  if (user) {
    next();
  } else {
    return res.status(401).send("Incorrect credentials");
  }
};
