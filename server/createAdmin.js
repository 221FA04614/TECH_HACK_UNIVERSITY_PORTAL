const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User.js');

// Load environment variables from .env file
dotenv.config();

const createAdminAccount = async () => {
  // Check if the MONGODB_URI is loaded
  if (!process.env.MONGODB_URI) {
    console.error('Error: MONGODB_URI is not defined in your .env file.');
    return;
  }
  
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Successfully connected to MongoDB Atlas...');

    // --- Set your desired admin credentials here ---
    const adminEmail = 'chandraneel230@gmail.com';
    const adminPassword = 'chandraneel230';
    // ---------------------------------------------

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('An admin account with this email already exists in Atlas.');
    } else {
      await User.create({
        name: 'Administrator',
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });
      console.log('✅ Admin account created successfully in MongoDB Atlas!');
    }
  } catch (error) {
    console.error('Error creating admin account:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB Atlas.');
  }
};

createAdminAccount();