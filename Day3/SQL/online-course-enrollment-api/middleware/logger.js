const { createLogger, transports, format } = require('winston');

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message }) => `[${timestamp}] ${level.toUpperCase()} ${message}`)
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'logs/app.log', level: 'info' })
  ]
});

module.exports = (req, res, next) => {
  const time = new Date().toISOString();
  const route = req.originalUrl;
  const method = req.method;
  const token = req.headers["x-auth-token"] ? "***" : "NONE";
  logger.info(`[${time}] ${method} ${route} - token: ${token}`);
  next();
};