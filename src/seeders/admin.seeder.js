import "dotenv/config.js";
import connectDB from "../config/db.js";
import Admin from "../models/admin.model.js";
import { hashPassword } from "../utils/password.js";

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminData = {
      name: "Admin",
      mailId: "admin@samridhi.com",
      mobileNo: "9876543210",
      password: await hashPassword("admin123"),
      isActive: true
    };

    const existingAdmin = await Admin.findOne({ mailId: adminData.mailId });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const admin = await Admin.create(adminData);

    console.log("Admin seeded successfully:", {
      id: admin._id,
      name: admin.name,
      mailId: admin.mailId
    });

    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();
