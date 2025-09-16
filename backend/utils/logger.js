import winston from "winston";
import path from "path";

const consoleFormat = winston.format.printf(({ timestamp, level, message, ...meta }) => {
    let metaString = Object.keys(meta).length ? JSON.stringify(meta) : "";
    return `[${timestamp}] ${level.toUpperCase()}: ${message} ${metaString}`;
  });
  
  export const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.errors({ stack: true }),
      winston.format.splat(),
      consoleFormat
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({
            filename: path.join("logs", "error.log"),
            level: "error"
        }),
        new winston.transports.File({
            filename: path.join("logs", "combine.log")
        }),
    ]
});