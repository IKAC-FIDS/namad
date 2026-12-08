const mongoose = require('mongoose');
module.exports = async function connectDB(config) {
  const options = { serverSelectionTimeoutMS: 10000 };
  if (config.mongoUser) Object.assign(options, { user: config.mongoUser, pass: config.mongoPassword, authSource: 'admin' });
  await mongoose.connect(config.mongoUri, options);
};
