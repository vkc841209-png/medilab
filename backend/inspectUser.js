require('dns').setServers(['8.8.8.8', '8.8.4.4']);
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 30000,
      socketTimeoutMS: 30000,
      heartbeatFrequencyMS: 10000,
    });
    console.log('Connected to MongoDB.');
    const patient = await User.findOne({ email: 'patient@medilab.com' }).lean();
    console.log('patient:', JSON.stringify(patient, null, 2));
    const lab = await User.findOne({ email: 'lab@medilab.com' }).lean();
    console.log('lab:', JSON.stringify(lab, null, 2));
    const admin = await User.findOne({ email: 'admin@medilab.com' }).lean();
    console.log('admin:', JSON.stringify(admin, null, 2));
    await mongoose.disconnect();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();