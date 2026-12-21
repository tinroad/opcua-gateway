const fs = require('fs');
const winston = require('winston');
const path = require('path');
const CONFIG = require('../config/config');

const PROJECT_ROOT = path.resolve(__dirname, '../..');
const DEFAULT_LOGS_DIR = path.join(PROJECT_ROOT, 'logs');

// Resolve a configured log file path safely while preserving the default logs/ directory fallback
function resolveLogFilePath(configuredPath, defaultFilename) {
  const trimmed = typeof configuredPath === 'string' ? configuredPath.trim() : '';
  if (!trimmed || trimmed === '.' || trimmed === '..') {
    return path.join(DEFAULT_LOGS_DIR, defaultFilename);
  }

  if (path.isAbsolute(trimmed)) {
    return path.normalize(trimmed);
  }

  // Bare filenames (e.g., "error.log" from defaults/.env.example) resolve under default logs/
  if (!trimmed.includes('/') && !trimmed.includes('\\')) {
    return path.join(DEFAULT_LOGS_DIR, trimmed);
  }

  return path.resolve(PROJECT_ROOT, trimmed);
}

const errorLogPath = resolveLogFilePath(CONFIG.LOG_FILE_ERROR, 'error.log');
const combinedLogPath = resolveLogFilePath(CONFIG.LOG_FILE_COMBINED, 'combined.log');

// Ensure parent directories exist for configured log files
fs.mkdirSync(path.dirname(errorLogPath), { recursive: true });
fs.mkdirSync(path.dirname(combinedLogPath), { recursive: true });

// Define log format
const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Create logger instance
const logger = winston.createLogger({
  level: CONFIG.LOG_LEVEL,
  format: logFormat,
  transports: [
    // Console transport
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    // File transport for errors
    new winston.transports.File({
      filename: errorLogPath,
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5
    }),
    // File transport for all logs
    new winston.transports.File({
      filename: combinedLogPath,
      maxsize: 5242880, // 5MB
      maxFiles: 5
    })
  ]
});

// Create a stream object for Morgan
logger.stream = {
  write: (message) => {
    logger.info(message.trim());
  }
};

logger.resolveLogFilePath = resolveLogFilePath;

module.exports = logger;