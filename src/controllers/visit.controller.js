import mongoose from "mongoose";
import Visit from "../models/visit.model.js";
import formatTime from "../utils/formateTime.js";
import salesOfficerModel from "../models/salesOfficer.model.js";

export const createVisit = async (req, res) => {
  try {
    let { farmerIds, salesOfficerId, date, startTime, location, latitude, longitude } = req.body;

    if (
      !Array.isArray(farmerIds) ||
      farmerIds.length === 0 ||
      !salesOfficerId ||
      !date ||
      !startTime ||
      !location
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    farmerIds = [...new Set(farmerIds)];

    const invalidFarmers = farmerIds.filter(
      id => !mongoose.Types.ObjectId.isValid(id)
    );

    if (!mongoose.Types.ObjectId.isValid(salesOfficerId) || invalidFarmers.length) {
      return res.status(400).json({
        success: false,
        message: "Invalid IDs provided"
      });
    }

    const visitDate = new Date(date);
    visitDate.setHours(0, 0, 0, 0);

    const activeVisit = await Visit.findOne({
      salesOfficerId,
      date: visitDate,
      endTime: null
    });

    if (activeVisit) {
      return res.status(409).json({
        success: false,
        message: "Active visit already exists"
      });
    }

    const visit = await Visit.create({
      farmerIds,
      salesOfficerId,
      date: visitDate,
      startTime,
      endTime: null,
      location,
      latitude,
      longitude
    });

    return res.status(201).json({
      success: true,
      message: "Visit started",
      data: visit
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const updateVisitEndTime = async (req, res) => {
  try {
    const { visitId } = req.params;
    const { endTime } = req.body;

    if (
      !mongoose.Types.ObjectId.isValid(visitId) ||
      !/^([01]\d|2[0-3]):([0-5]\d)$/.test(endTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid visitId or endTime"
      });
    }

    const visit = await Visit.findOneAndUpdate(
      { _id: visitId, endTime: null },
      { endTime },
      { new: true }
    );

    if (!visit) {
      return res.status(404).json({
        success: false,
        message: "Visit not found or already ended"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Visit ended",
      data: visit
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const getAllFarmersWithVisitCount = async (req, res) => {
  try {
    const data = await Visit.aggregate([
      { $unwind: "$farmerIds" },
      {
        $group: {
          _id: "$farmerIds",
          totalVisits: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "farmers",
          localField: "_id",
          foreignField: "_id",
          as: "farmer"
        }
      },
      { $unwind: "$farmer" },
      {
        $project: {
          farmerId: "$_id",
          name: "$farmer.name",
          mobileNo: "$farmer.mobileNo",
          village: "$farmer.village",
          totalVisits: 1
        }
      },
      { $sort: { totalVisits: -1 } }
    ]);

    return res.status(200).json({
      success: true,
      data
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getFarmersVisitedBySalesOfficer = async (req, res) => {
  try {
    const { salesOfficerId } = req.params;

    // Validate ObjectId first
    if (!mongoose.Types.ObjectId.isValid(salesOfficerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID"
      });
    }

    // Check if ID belongs to sales officer
    const salesOfficer = await salesOfficerModel.findById(salesOfficerId);

    /* ================= SALES OFFICER LOGIC ================= */
    if (salesOfficer) {
      const data = await Visit.aggregate([
        { $match: { salesOfficerId: new mongoose.Types.ObjectId(salesOfficerId) } },
        { $unwind: "$farmerIds" },
        {
          $group: {
            _id: "$farmerIds",
            totalVisits: { $sum: 1 },
            visits: {
              $push: {
                date: "$date",
                startTime: "$startTime",
                endTime: "$endTime"
              }
            }
          }
        },
        {
          $lookup: {
            from: "farmers",
            localField: "_id",
            foreignField: "_id",
            as: "farmer"
          }
        },
        { $unwind: "$farmer" },
        {
          $project: {
            farmerId: "$_id",
            name: "$farmer.name",
            mobileNo: "$farmer.mobileNo",
            village: "$farmer.village",
            totalVisits: 1,
            visits: 1
          }
        },
        { $sort: { totalVisits: -1 } }
      ]);

      return res.status(200).json({
        success: true,
        data
      });
    }

    /* ================= FARMER LOGIC ================= */
    const visits = await Visit.aggregate([
      { $match: { farmerIds: new mongoose.Types.ObjectId(salesOfficerId) } },
      {
        $project: {
          date: 1,
          startTime: 1,
          endTime: 1
        }
      },
      { $sort: { date: -1 } }
    ]);

    if (!visits.length) {
      return res.status(200).json({
        success: true,
        data: {
          farmerId: salesOfficerId,
          totalVisits: 0,
          visits: []
        }
      });
    }

    const formattedVisits = visits.map(v => ({
      date: new Date(v.date).toLocaleDateString("en-GB"),
      startTime: formatTime(v.startTime),
      endTime: v.endTime ? formatTime(v.endTime) : null
    }));

    return res.status(200).json({
      success: true,
      data: {
        farmerId: salesOfficerId,
        totalVisits: formattedVisits.length,
        visits: formattedVisits
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getVisitsByFarmer = async (req, res) => {
  try {
    const { farmerId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmerId"
      });
    }

    const visits = await Visit.aggregate([
      { $match: { farmerIds: new mongoose.Types.ObjectId(farmerId) } },

      {
        $project: {
          date: 1,
          startTime: 1,
          endTime: 1
        }
      },

      { $sort: { date: -1 } }
    ]);

    if (!visits.length) {
      return res.status(200).json({
        success: true,
        data: {
          farmerId,
          totalVisits: 0,
          visits: []
        }
      });
    }

    /* Format response */
    const formattedVisits = visits.map(v => ({
      date: new Date(v.date).toLocaleDateString("en-GB"),
      startTime: formatTime(v.startTime),
      endTime: v.endTime ? formatTime(v.endTime) : null
    }));

    return res.status(200).json({
      success: true,
      data: {
        farmerId,
        totalVisits: formattedVisits.length,
        visits: formattedVisits
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllVisits = async (req, res) => {
  try {
    const data = await Visit.find()
      .populate("farmerIds", "name mobileNo village")
      .populate("salesOfficerId", "name designation mobileNo")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
