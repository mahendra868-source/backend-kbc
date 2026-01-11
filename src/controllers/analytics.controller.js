import SalesOfficer from "../models/salesOfficer.model.js";
import Order from "../models/order.model.js";
import Visit from "../models/visit.model.js";
import Demo from "../models/demo.model.js";
import Farmer from "../models/farmer.model.js";

export const getEmployeeStats = async (req, res) => {
    try {
        const totalEmployees = await SalesOfficer.countDocuments();
        const activeEmployees = await SalesOfficer.countDocuments({ isActive: true });

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const todayVisits = await Visit.countDocuments({
            createdAt: { $gte: today, $lt: tomorrow }
        });

        const thisMonth = new Date();
        thisMonth.setDate(1);
        thisMonth.setHours(0, 0, 0, 0);

        const monthlyFarmers = await Farmer.countDocuments({
            createdAt: { $gte: thisMonth }
        });

        const monthlyDemos = await Demo.countDocuments({
            createdAt: { $gte: thisMonth }
        });

        return res.status(200).json({
            success: true,
            data: {
                totalEmployees,
                activeEmployees,
                todayVisits,
                monthlyFarmers,
                monthlyDemos
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getTopPerformers = async (req, res) => {
    try {
        const employees = await SalesOfficer.find({ isActive: true }).limit(10);

        const performersWithStats = await Promise.all(
            employees.map(async (emp) => {
                const visits = await Visit.countDocuments({ salesOfficer: emp._id });
                const orders = await Order.find({ salesOfficer: emp._id });
                const totalSales = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

                return {
                    id: emp._id,
                    name: emp.name,
                    designation: emp.designation,
                    sales: totalSales,
                    visits: visits,
                    rating: 4.8
                };
            })
        );

        const sortedPerformers = performersWithStats
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 5);

        return res.status(200).json({
            success: true,
            data: sortedPerformers
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getRecentJoiners = async (req, res) => {
    try {
        const recentEmployees = await SalesOfficer
            .find({ isActive: true })
            .sort({ createdAt: -1 })
            .limit(5);

        const joiners = recentEmployees.map(emp => ({
            id: emp._id,
            name: emp.name,
            designation: emp.designation,
            mobile: emp.mobileNo,
            location: emp.location?.city || emp.location?.district || 'N/A',
            date: emp.createdAt.toLocaleDateString()
        }));

        return res.status(200).json({
            success: true,
            data: joiners
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getHiringGrowth = async (req, res) => {
    try {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const employees = await SalesOfficer.find({
            createdAt: { $gte: sixMonthsAgo }
        });

        const monthlyData = {};
        employees.forEach(emp => {
            const month = emp.createdAt.toLocaleDateString('en-US', { month: 'short' });
            monthlyData[month] = (monthlyData[month] || 0) + 1;
        });

        const growthData = Object.keys(monthlyData).map(month => ({
            month,
            value: monthlyData[month]
        }));

        return res.status(200).json({
            success: true,
            data: growthData
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
