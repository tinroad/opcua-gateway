const fs = require('fs');
const os = require('os');
const path = require('path');
const winston = require('winston');

const PROJECT_ROOT = path.resolve(__dirname, '../../..');
const DEFAULT_LOGS_DIR = path.join(PROJECT_ROOT, 'logs');

describe('logger configuration', () => {
  const originalEnv = { ...process.env };
  const tempDirs = [];
  const createdLoggers = [];

  function makeTempDir() {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'opcua-gateway-logger-'));
    tempDirs.push(dir);
    return dir;
  }

  function loadFreshLogger() {
    jest.resetModules();
    const logger = require('../../utils/logger');
    createdLoggers.push(logger);
    return logger;
  }

  function getFileTransportPaths(logger) {
    return logger.transports
      .filter((t) => t instanceof winston.transports.File)
      .map((t) => ({
        level: t.level,
        fullPath: path.join(t.dirname, t.filename)
      }));
  }

  afterEach(async () => {
    while (createdLoggers.length > 0) {
      const instance = createdLoggers.pop();
      instance.close();
    }

    // Restore environment variables
    for (const key of ['LOG_FILE_ERROR', 'LOG_FILE_COMBINED', 'LOG_LEVEL']) {
      if (originalEnv[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = originalEnv[key];
      }
    }

    // Remove temporary directories created during tests
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  test('falls back to default logs/ directory when LOG_FILE_* env vars are unset', () => {
    delete process.env.LOG_FILE_ERROR;
    delete process.env.LOG_FILE_COMBINED;

    const logger = loadFreshLogger();
    const fileTransports = getFileTransportPaths(logger);

    expect(fileTransports).toEqual([
      { level: 'error', fullPath: path.join(DEFAULT_LOGS_DIR, 'error.log') },
      { level: undefined, fullPath: path.join(DEFAULT_LOGS_DIR, 'combined.log') }
    ]);
  });

  test('resolves bare filenames under default logs/ and relative paths against project root', () => {
    const logger = loadFreshLogger();

    expect(logger.resolveLogFilePath('', 'error.log')).toBe(
      path.join(DEFAULT_LOGS_DIR, 'error.log')
    );
    expect(logger.resolveLogFilePath('   ', 'combined.log')).toBe(
      path.join(DEFAULT_LOGS_DIR, 'combined.log')
    );
    expect(logger.resolveLogFilePath('custom-error.log', 'error.log')).toBe(
      path.join(DEFAULT_LOGS_DIR, 'custom-error.log')
    );
    expect(logger.resolveLogFilePath('./custom-logs/app.log', 'combined.log')).toBe(
      path.resolve(PROJECT_ROOT, './custom-logs/app.log')
    );
    expect(logger.resolveLogFilePath('/var/log/opcua/error.log', 'error.log')).toBe(
      '/var/log/opcua/error.log'
    );
  });

  test('uses custom LOG_FILE_ERROR and LOG_FILE_COMBINED paths, creates parent dirs, and writes logs', async () => {
    const baseTemp = makeTempDir();
    const customErrorPath = path.join(baseTemp, 'nested/errors/custom-error.log');
    const customCombinedPath = path.join(baseTemp, 'nested/all/custom-combined.log');

    process.env.LOG_FILE_ERROR = customErrorPath;
    process.env.LOG_FILE_COMBINED = customCombinedPath;
    process.env.LOG_LEVEL = 'info';

    const logger = loadFreshLogger();
    const fileTransports = getFileTransportPaths(logger);

    expect(fileTransports).toEqual([
      { level: 'error', fullPath: customErrorPath },
      { level: undefined, fullPath: customCombinedPath }
    ]);
    expect(fs.existsSync(path.dirname(customErrorPath))).toBe(true);
    expect(fs.existsSync(path.dirname(customCombinedPath))).toBe(true);

    logger.info('custom combined message');
    logger.error('custom error message');

    // Wait briefly for Winston file streams to flush
    await new Promise((resolve) => setTimeout(resolve, 150));

    const combinedContent = fs.readFileSync(customCombinedPath, 'utf8');
    const errorContent = fs.readFileSync(customErrorPath, 'utf8');

    expect(combinedContent).toContain('custom combined message');
    expect(combinedContent).toContain('custom error message');
    expect(errorContent).toContain('custom error message');
    expect(errorContent).not.toContain('custom combined message');
  });
});
