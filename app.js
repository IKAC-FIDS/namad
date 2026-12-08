const express = require('express');
const mongoose = require('mongoose');
const { timingSafeEqual } = require('node:crypto');
const { loadConfig } = require('./src/Configs/runtime');
const connectDB = require('./src/Db/connection');

function createApp(config, db = mongoose) {
  const app = express();
  app.disable('x-powered-by');
  app.get('/health/live', (req, res) => res.json({ status: 'ok' }));
  app.get('/health/ready', async (req, res) => {
    try {
      if (db.connection.readyState !== 1) throw new Error('not connected');
      await db.connection.db.admin().ping({ maxTimeMS: 2000 });
      res.json({ status: 'ready' });
    } catch { res.status(503).json({ status: 'not_ready' }); }
  });
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));
  if (config.legacyEnabled) {
    app.use('/v1', (req, res, next) => {
      const actual = Buffer.from(req.get('authorization') || '');
      const expected = Buffer.from(`Bearer ${config.legacyToken}`);
      if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return res.status(401).json({ error: 'UNAUTHORIZED' });
      next();
    });
    app.use('/v1/submit/wallet', require('./src/Routes/Submit/wallet.routes'));
    app.use('/v1/evaluate/wallet', require('./src/Routes/Evaluate/wallet.routes'));
    app.all('/v1/submit/transfer', (req, res) => res.status(501).json({ error: 'LEGACY_TRANSFER_DISABLED' }));
  }
  app.use((req, res) => res.status(404).json({ error: 'NOT_FOUND' }));
  app.use((err, req, res, next) => { if (res.headersSent) return next(err); res.status(err.status === 413 ? 413 : err.status === 400 ? 400 : 500).json({ error: 'REQUEST_FAILED' }); });
  return app;
}
async function start() {
  const config = loadConfig();
  await connectDB(config);
  const server = createApp(config).listen(config.port, '0.0.0.0', () => console.log(`Namad listening on ${config.port}`));
  server.on('error', () => { console.error('HTTP server failed'); process.exit(1); });
  let stopping = false;
  function shutdown() {
    if (stopping) return; stopping = true;
    const timer = setTimeout(() => process.exit(1), 10000); timer.unref();
    server.close(async () => { try { await mongoose.disconnect(); process.exit(0); } catch { process.exit(1); } });
  }
  process.on('SIGTERM', shutdown); process.on('SIGINT', shutdown);
}
if (require.main === module) start().catch(() => { console.error('Namad startup failed; check configuration and database availability'); process.exit(1); });
module.exports = { createApp };
