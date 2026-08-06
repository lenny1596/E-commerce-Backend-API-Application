import { ApplicationError } from "../errors/application.error.js";
import { logger } from "../middlewares/winstonLogger.middleware.js";

export default function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error. Please try again.";
  const logMessage = `${req.method} ${req.url} ${statusCode} ${message}`;

  // log the error
  if (statusCode >= 500) {
    logger.error(logMessage, { stack: err.stack });
  } else if (statusCode >= 400) {
    logger.warn(logMessage, { stack: err.stack });
  } else {
    logger.info(logMessage, { stack: err.stack });
  }

  // in production, mask 500-level errors for users with a specific message
  if (process.env.NODE_ENV === "production" && statusCode >= 500 && !(err instanceof ApplicationError)) {
    message = "Internal server error. Please try again.";
  }

  res.status(statusCode).json({ error: message });
}
