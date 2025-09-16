import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import ApiError from "../utils/ApiError.js";
import { logger } from "../utils/logger.js";

const publicKey = fs.readFileSync(path.join("keys", "public.key"), "utf8");
logger.info("Public key length:", publicKey?.length);


const verifyToken = (req, res, next) => {
  const accessToken = req.cookies.accessToken;
  if (!accessToken) {
    logger.error('No access token in cookie');
    throw new ApiError(401, 'No access token', 'NO_TOKEN');
  }

  try {
    logger.info('Access token received:', accessToken.slice(0, 10));
    const decoded = jwt.verify(accessToken, publicKey, {
      algorithms: ["RS256"],
    });
    logger.info("Cookies:", req.cookies);

    req.user = { userId: decoded.userId, role: decoded.role };

    next();
  } catch (err) {
    logger.error('Invalid or expired access token');
    throw new ApiError(401, 'Invalid or expired token', 'INVALID_TOKEN');
  }
};


export default verifyToken;