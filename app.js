import "dotenv/config.js";
import cors from "cors";
import express from "express";
import connectDB from "./src/config/db.js";
import product from "./src/routes/product.route.js"
import categories from "./src/routes/categories.route.js"
import subCategories from "./src/routes/subCategories.route.js"
import farmer from "./src/routes/farmer.route.js"
import visit from "./src/routes/visit.route.js"
import demo from "./src/routes/demo.route.js"
import cart from "./src/routes/cart.route.js"
import salesOfficerRoutes from "./src/routes/salesOfficer.routes.js"
import order from "./src/routes/order.route.js"
import complaint from "./src/routes/complaint.route.js";
import adminRoutes from "./src/routes/admin.route.js";
import locationRoutes from "./src/routes/location.route.js";
import analyticsRoutes from "./src/routes/analytics.route.js";
import stockRoutes from "./src/routes/stock.route.js";
import employeeRoutes from "./src/routes/employee.route.js";
import designationRoutes from "./src/routes/designation.route.js";
import paymentRoutes from "./src/routes/payment.routes.js";
import attendanceRoutes from "./src/routes/attendance.routes.js";
import godownRoutes from "./src/routes/godown.routes.js";
import skuRoutes from "./src/routes/sku.route.js";
import schemeRoutes from "./src/routes/scheme.route.js";
import teamRoutes from "./src/routes/team.route.js";
import policyRoutes from "./src/routes/policy.route.js";
import leaveRoutes from "./src/routes/leave.route.js";
import masterDataRoutes from "./src/routes/masterData.route.js";
import farmerTypeRoutes from "./src/routes/farmerType.route.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: [
      "*",
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:8081",
      process.env.VITE_ADMIN_BASE_URL,
      ...(process.env.VITE_ADMIN_BASE_URL ? [process.env.VITE_ADMIN_BASE_URL] : [])
    ].filter(Boolean),
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);



app.use('/api/product', product);
app.use('/api/categories', categories)
app.use('/api/subCategories', subCategories)
app.use('/api/farmer', farmer)
app.use('/api/visit', visit)
app.use('/api/demo', demo)
app.use('/api/cart', cart)
app.use("/api/salesOfficer", salesOfficerRoutes);
app.use("/api/order", order);
app.use("/api/complaint", complaint);
app.use("/api/admin", adminRoutes);
app.use("/api/location", locationRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/designation", designationRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/godown", godownRoutes);
app.use("/api/sku", skuRoutes);
app.use("/api/scheme", schemeRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/policy", policyRoutes);
app.use("/api/leave", leaveRoutes);
app.use("/api/master", masterDataRoutes);
app.use("/api/farmerType", farmerTypeRoutes);


app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Something went wrong",
  });
});


app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 3000;

// Initialize database connection
let dbConnected = false;
const initializeDB = async () => {
  if (!dbConnected) {
    try {
      await connectDB();
      dbConnected = true;
    } catch (error) {
      console.error("Database connection failed:", error);
      throw error;
    }
  }
};

// Initialize DB connection for all requests
app.use(async (req, res, next) => {
  if (!dbConnected) {
    try {
      await initializeDB();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Database connection failed"
      });
    }
  }
  next();
});

// Export for Vercel serverless functions
export default app;

// Start server only if not in Vercel environment
if (!process.env.VERCEL) {
  const startServer = async () => {
    try {
      await initializeDB();
      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    } catch (error) {
      console.error("Server failed to start", error);
      process.exit(1);
    }
  };
  
  startServer();
}