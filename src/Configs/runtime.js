function loadConfig(env = process.env) {
  const port = Number(env.PORT || 5000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  if (!env.MONGO_URI || !/^mongodb(?:\+srv)?:\/\//.test(env.MONGO_URI)) throw new Error('MONGO_URI is required');
  const legacyEnabled = env.ENABLE_LEGACY_WALLET_API === 'true';
  if (legacyEnabled && (!env.LEGACY_API_TOKEN || env.LEGACY_API_TOKEN.length < 32)) throw new Error('Legacy API requires a token of at least 32 characters');
  if (Boolean(env.MONGO_USER) !== Boolean(env.MONGO_PASSWORD)) throw new Error('Mongo credentials must be paired');
  return { port, mongoUri: env.MONGO_URI, mongoUser: env.MONGO_USER, mongoPassword: env.MONGO_PASSWORD, legacyEnabled, legacyToken: env.LEGACY_API_TOKEN };
}
module.exports = { loadConfig };
