import jwt from "jsonwebtoken";

const generateJWT = (data) => {
  const secretKey = process.env.JWT_SECRET;
  return jwt.sign(data, secretKey, { expiresIn: "7d" });
};

export { generateJWT };
