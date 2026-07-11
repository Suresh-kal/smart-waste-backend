const bcrypt = require("bcryptjs");
const User = require("../models/user");

const seedAdmin = async () => {
    try {

        const admin = await User.findOne({ role: "admin" });

        if (admin) {
            console.log("✅ Admin already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);

        await User.create({
            name: "Administrator",
            email: "admin@smartwaste.com",
            password: hashedPassword,
            role: "admin"
        });

        console.log("🎉 Default admin created.");

    } catch (error) {
        console.error("❌ Admin Seeder Error:", error.message);
    }
};

module.exports = seedAdmin;