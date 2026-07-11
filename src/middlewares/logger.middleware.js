import { appendFile } from "node:fs/promises";

export const logger = async (req, res, next) => {
  // start timer
  const start = Date.now();

  // listen for the response finish event
  res.on("finish", async () => {
    // total time the req-res cycle took
    const duration = Date.now() - start;
    // formatted log date
    const data = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms\n`;

    try {
      await appendFile("logs/requests.log", data);
    } catch (error) {
      console.error("Failed to write log:", error);
    }
  });

  next();
};
