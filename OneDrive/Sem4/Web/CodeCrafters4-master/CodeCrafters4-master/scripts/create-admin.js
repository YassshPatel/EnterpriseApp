/**
 * Script to create an admin user
 * Run with: node scripts/create-admin.js
 */

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config({ path: ".env.local" });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: false },
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const email = process.argv[2] || "admin@example.com";
    const password = process.argv[3] || "admin123";
    const name = process.argv[4] || "Admin User";

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // Update password if user exists
      const hashedPassword = await bcrypt.hash(password, 10);
      existingUser.password = hashedPassword;
      existingUser.name = name;
      await existingUser.save();
      console.log(`✅ Updated user: ${email}`);
    } else {
      // Create new user
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = new User({
        name,
        email,
        password: hashedPassword,
      });
      await user.save();
      console.log(`✅ Created admin user: ${email}`);
    }

    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log("\n⚠️  Remember to change the default password!");

    await mongoose.disconnect();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

createAdmin();

