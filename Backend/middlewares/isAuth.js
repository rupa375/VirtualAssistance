import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Token is not present" });
    }

    const verifyToken = jwt.verify(
      token,
      process.env.JWT_SECRET_KEY
    );

    req.userId = verifyToken.userId;
    next();
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "isAuth error" });
  }
};

export default isAuth;
