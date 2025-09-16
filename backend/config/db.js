import mongoose from "mongoose";
import { logger } from "../utils/logger.js";
import ApiError from "../utils/ApiError.js";

export const connectDB = async () => {
      try {
        mongoose.connect(process.env.MONGO_URI);
        logger.info("Mongo DB is connected successfully.");
    } catch (err) {
        logger.error(`Mongo DB connection failed: ${err.message}`);
        process.exit(1);
    }

};   
    