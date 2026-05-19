import jwt from "jsonwebtoken";
const isAuth = async (req, res, next) => {
  try {
    let token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "User does have a token" });
    }

    const verifyToken = jwt.verify(token, process.env.SECRET_KEY);

    if (!verifyToken) {
      return res
        .status(400)
        .json({ message: "User does not have valid token" });
    }
    req.userId = verifyToken.userId;
    next();
  } catch (error) {
    return res.status(500).json({ message: "isAuth Error" + error });
  }
};

export default isAuth;
