import dotenv from "dotenv";
import Designation from "../models/designation.model.js";
import connectDB from "../config/db.js";

dotenv.config();

const designations = [
    { name: 'SR. GM', level: 1 },
    { name: 'GM Sir', level: 2 },
    { name: 'SR. AGM Sir', level: 3 },
    { name: 'AGM Sir', level: 4 },
    { name: 'Sr. RSM', level: 5 },
    { name: 'RSM', level: 6 },
    { name: 'SR. SDM', level: 7 },
    { name: 'SDM', level: 8 },
    { name: 'SR. DDSM', level: 9 },
    { name: 'DDSM', level: 10 },
    { name: 'SR. DBM', level: 11 },
    { name: 'DBM', level: 12 },
    { name: 'SR. BM', level: 13 },
    { name: 'BM', level: 14 },
    { name: 'SR. ABM', level: 15 },
    { name: 'ABM', level: 16 },
    { name: 'SR. ASM', level: 17 },
    { name: 'ASM', level: 18 },
    { name: 'AM', level: 19 },
    { name: 'SO', level: 20 },
];

const seedDesignations = async () => {
    try {
        await connectDB();

        console.log("Clearing existing designations...");
        await Designation.deleteMany({});

        console.log("Inserting designations...");
        await Designation.insertMany(designations);

        console.log("✅ Successfully seeded 20 designations!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding designations:", error);
        process.exit(1);
    }
};

seedDesignations();
