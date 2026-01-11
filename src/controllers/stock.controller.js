import { Stock, StockRequest, InwardShipment } from "../models/stock.model.js";

export const getEmployeeStock = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const stock = await Stock.find({ employeeId });
        return res.status(200).json({
            success: true,
            data: stock
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getGodownStock = async (req, res) => {
    try {
        const { godownId } = req.params;
        const stock = await Stock.find({ godownId });
        return res.status(200).json({
            success: true,
            data: stock
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const createStock = async (req, res) => {
    try {
        const stock = await Stock.create(req.body);
        return res.status(201).json({
            success: true,
            data: stock
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        const stock = await Stock.findByIdAndUpdate(id, req.body, { new: true });

        if (!stock) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: stock
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const createStockRequest = async (req, res) => {
    try {
        const request = await StockRequest.create(req.body);
        return res.status(201).json({
            success: true,
            message: "Stock request created successfully",
            data: request
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getStockRequests = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const filter = employeeId ? { employeeId } : {};
        const requests = await StockRequest.find(filter).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            data: requests
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getInwardShipments = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const filter = employeeId ? { employeeId } : {};
        const shipments = await InwardShipment.find(filter).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            data: shipments
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const createInwardShipment = async (req, res) => {
    try {
        const shipment = await InwardShipment.create(req.body);
        return res.status(201).json({
            success: true,
            data: shipment
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const confirmShipment = async (req, res) => {
    try {
        const { id } = req.params;
        const shipment = await InwardShipment.findByIdAndUpdate(
            id,
            { status: "Delivered" },
            { new: true }
        );

        if (!shipment) {
            return res.status(404).json({
                success: false,
                message: "Shipment not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Shipment confirmed",
            data: shipment
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
