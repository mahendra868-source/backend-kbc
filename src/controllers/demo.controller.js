// import mongoose from "mongoose";
// import Demo from "../models/demo.model.js";
// import formatTime from "../utils/formateTime.js";
// import salesOfficerModel from "../models/salesOfficer.model.js";


// export const createDemo = async (req, res) => {
//   try {
//     let {
//       farmerId,
//       salesOfficerId,
//       date,
//       startTime,
//       location,
//       crops,
//       products
//     } = req.body;

//     if (crops && !Array.isArray(crops)) crops = [crops];
//     if (products && !Array.isArray(products)) products = [products];

//     if (
//       !Array.isArray(farmerId) ||
//       farmerId.length === 0 ||
//       !salesOfficerId ||
//       !date ||
//       !startTime ||
//       !location ||
//       !crops?.length ||
//       !products?.length
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required"
//       });
//     }

//     farmerId = [...new Set(farmerId)];

//     const invalidFarmers = farmerId.filter(
//       id => !mongoose.Types.ObjectId.isValid(id)
//     );

//     if (
//       invalidFarmers.length > 0 ||
//       !mongoose.Types.ObjectId.isValid(salesOfficerId)
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid IDs provided"
//       });
//     }

//     const demoDate = new Date(date);
//     demoDate.setHours(0, 0, 0, 0);

//     const activeDemo = await Demo.findOne({
//       farmerId: { $in: farmerId },
//       salesOfficerId,
//       date: demoDate,
//       endTime: null
//     });

//     if (activeDemo) {
//       return res.status(409).json({
//         success: false,
//         message: "Active demo already exists"
//       });
//     }

//     const demo = await Demo.create({
//       farmerId,
//       salesOfficerId,
//       date: demoDate,
//       startTime,
//       endTime: null,
//       location,
//       crops,
//       products
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Demo started successfully",
//       data: demo
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };



// export const updateDemoEndTime = async (req, res) => {
//   try {
//     const { demoId } = req.params;
//     const { endTime } = req.body;

//     if (
//       !mongoose.Types.ObjectId.isValid(demoId) ||
//       !/^([01]\d|2[0-3]):([0-5]\d)$/.test(endTime)
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid demoId or endTime"
//       });
//     }

//     const demo = await Demo.findOneAndUpdate(
//       { _id: demoId, endTime: null },
//       { endTime },
//       { new: true }
//     );

//     if (!demo) {
//       return res.status(404).json({
//         success: false,
//         message: "Demo not found or already ended"
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Demo ended successfully",
//       data: demo
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };



// export const getAllFarmersWithDemoCount = async (req, res) => {
//   try {
//     const data = await Demo.aggregate([
//       {
//         $group: {
//           _id: "$farmerId",
//           totalDemos: { $sum: 1 }
//         }
//       },
//       {
//         $lookup: {
//           from: "farmers",
//           localField: "_id",
//           foreignField: "_id",
//           as: "farmer"
//         }
//       },
//       { $unwind: "$farmer" },
//       {
//         $project: {
//           farmerId: "$_id",
//           name: "$farmer.name",
//           mobileNo: "$farmer.mobileNo",
//           village: "$farmer.village",
//           totalDemos: 1
//         }
//       },
//       { $sort: { totalDemos: -1 } }
//     ]);

//     return res.status(200).json({
//       success: true,
//       data
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };



// export const getFarmersDemoBySalesOfficer = async (req, res) => {
//   try {
//     const { salesOfficerId } = req.params;

//     // ✅ Validate ObjectId
//     if (!mongoose.Types.ObjectId.isValid(salesOfficerId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid ID"
//       });
//     }

//     // ✅ Check if ID belongs to Sales Officer
//     const salesOfficer = await salesOfficerModel.findById(salesOfficerId);

//     /* ================= SALES OFFICER LOGIC ================= */
//     if (salesOfficer) {
//       const data = await Demo.aggregate([
//         {
//           $match: {
//             salesOfficerId: new mongoose.Types.ObjectId(salesOfficerId)
//           }
//         },
//         {
//           $group: {
//             _id: "$farmerId",
//             totalDemos: { $sum: 1 },
//             demos: {
//               $push: {
//                 date: "$date",
//                 startTime: "$startTime",
//                 endTime: "$endTime",
//                 crops: "$crops",
//                 products: "$products",
//                 location: "$location"
//               }
//             }
//           }
//         },
//         {
//           $lookup: {
//             from: "farmers",
//             localField: "_id",
//             foreignField: "_id",
//             as: "farmer"
//           }
//         },
//         { $unwind: "$farmer" },
//         {
//           $project: {
//             farmerId: "$_id",
//             name: "$farmer.name",
//             mobileNo: "$farmer.mobileNo",
//             village: "$farmer.village",
//             totalDemos: 1,
//             demos: 1
//           }
//         },
//         { $sort: { totalDemos: -1 } }
//       ]);

//       return res.status(200).json({
//         success: true,
//         data
//       });
//     }

//     /* ================= FARMER LOGIC ================= */
//     const demos = await Demo.aggregate([
//       {
//         $match: {
//           farmerId: new mongoose.Types.ObjectId(salesOfficerId)
//         }
//       },
//       {
//         $project: {
//           date: 1,
//           startTime: 1,
//           endTime: 1,
//           crops: 1,
//           products: 1,
//           location: 1
//         }
//       },
//       { $sort: { date: -1 } }
//     ]);

//     if (!demos.length) {
//       return res.status(404).json({
//         success: false,
//         message: "No demos found for this farmer"
//       });
//     }

//     const formattedDemos = demos.map(d => ({
//       date: new Date(d.date).toLocaleDateString("en-GB"),
//       startTime: formatTime(d.startTime),
//       endTime: d.endTime ? formatTime(d.endTime) : null,
//       crops: d.crops,
//       products: d.products,
//       location: d.location
//     }));

//     return res.status(200).json({
//       success: true,
//       data: {
//         farmerId: salesOfficerId,
//         totalDemos: formattedDemos.length,
//         demos: formattedDemos
//       }
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };





// export const getDemosByFarmer = async (req, res) => {
//   try {
//     const { farmerId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(farmerId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid farmerId"
//       });
//     }

//     const demos = await Demo.find({ farmerId })
//       .sort({ date: -1 });

//     if (!demos.length) {
//       return res.status(404).json({
//         success: false,
//         message: "No demos found"
//       });
//     }

//     const formatted = demos.map(d => ({
//       date: new Date(d.date).toLocaleDateString("en-GB"),
//       startTime: formatTime(d.startTime),
//       endTime: d.endTime ? formatTime(d.endTime) : null,
//       crops: d.crops,
//       products: d.products,
//       location: d.location
//     }));

//     return res.status(200).json({
//       success: true,
//       data: {
//         farmerId,
//         totalDemos: formatted.length,
//         demos: formatted
//       }
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };











import mongoose from "mongoose";
import Demo from "../models/demo.model.js";
import formatTime from "../utils/formateTime.js";
import salesOfficerModel from "../models/salesOfficer.model.js";

export const createDemo = async (req, res) => {
  try {
    let {
      farmerId,
      salesOfficerId,
      date,
      startTime,
      location,
      crops,
      products
    } = req.body;

    // Ensure crops and products are arrays
    if (crops && !Array.isArray(crops)) crops = [crops];
    if (products && !Array.isArray(products)) products = [products];

    if (
      !Array.isArray(farmerId) ||
      farmerId.length === 0 ||
      !salesOfficerId ||
      !date ||
      !startTime ||
      !location ||
      !crops?.length ||
      !products?.length
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Remove duplicate farmer IDs
    farmerId = [...new Set(farmerId)];

    const invalidFarmers = farmerId.filter(
      id => !mongoose.Types.ObjectId.isValid(id)
    );

    if (
      invalidFarmers.length > 0 ||
      !mongoose.Types.ObjectId.isValid(salesOfficerId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid IDs provided"
      });
    }

    const demoDate = new Date(date);
    demoDate.setHours(0, 0, 0, 0);

    const activeDemo = await Demo.findOne({
      farmerId: { $in: farmerId },
      salesOfficerId,
      date: demoDate,
      endTime: null
    });

    if (activeDemo) {
      return res.status(409).json({
        success: false,
        message: "Active demo already exists"
      });
    }

    const demo = await Demo.create({
      farmerId,
      salesOfficerId,
      date: demoDate,
      startTime,
      endTime: null,
      location,
      crops,
      products
    });

    return res.status(201).json({
      success: true,
      message: "Demo started successfully",
      data: demo
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const updateDemoEndTime = async (req, res) => {
  try {
    const { demoId } = req.params;
    const { endTime } = req.body;

    if (
      !mongoose.Types.ObjectId.isValid(demoId) ||
      !/^([01]\d|2[0-3]):([0-5]\d)$/.test(endTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid demoId or endTime"
      });
    }

    const demo = await Demo.findOneAndUpdate(
      { _id: demoId, endTime: null },
      { endTime },
      { new: true }
    );

    if (!demo) {
      return res.status(404).json({
        success: false,
        message: "Demo not found or already ended"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Demo ended successfully",
      data: demo
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllFarmersWithDemoCount = async (req, res) => {
  try {
    const data = await Demo.aggregate([
      { $unwind: "$farmerId" }, // Added unwind to match Visit logic
      {
        $group: {
          _id: "$farmerId",
          totalDemos: { $sum: 1 }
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
          totalDemos: 1
        }
      },
      { $sort: { totalDemos: -1 } }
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

export const getFarmersDemoBySalesOfficer = async (req, res) => {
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
      const data = await Demo.aggregate([
        { $match: { salesOfficerId: new mongoose.Types.ObjectId(salesOfficerId) } },
        { $unwind: "$farmerId" }, // Added unwind to match Visit logic
        {
          $group: {
            _id: "$farmerId",
            totalDemos: { $sum: 1 },
            demos: {
              $push: {
                date: "$date",
                startTime: "$startTime",
                endTime: "$endTime",
                crops: "$crops",
                products: "$products",
                location: "$location"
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
            totalDemos: 1,
            demos: 1
          }
        },
        { $sort: { totalDemos: -1 } }
      ]);

      return res.status(200).json({
        success: true,
        data
      });
    }

    /* ================= FARMER LOGIC ================= */
    // Using aggregation to match Visit controller style
    const demos = await Demo.aggregate([
      { $match: { farmerId: new mongoose.Types.ObjectId(salesOfficerId) } },
      {
        $project: {
          date: 1,
          startTime: 1,
          endTime: 1,
          crops: 1,
          products: 1,
          location: 1
        }
      },
      { $sort: { date: -1 } }
    ]);

    if (!demos.length) {
      return res.status(404).json({
        success: false,
        message: "No demos found for this farmer"
      });
    }

    const formattedDemos = demos.map(d => ({
      date: new Date(d.date).toLocaleDateString("en-GB"),
      startTime: formatTime(d.startTime),
      endTime: d.endTime ? formatTime(d.endTime) : null,
      crops: d.crops,
      products: d.products,
      location: d.location
    }));

    return res.status(200).json({
      success: true,
      data: {
        farmerId: salesOfficerId,
        totalDemos: formattedDemos.length,
        demos: formattedDemos
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getDemosByFarmer = async (req, res) => {
  try {
    const { farmerId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmerId"
      });
    }

    // Switched to aggregate to match getVisitsByFarmer logic
    const demos = await Demo.aggregate([
      { $match: { farmerId: new mongoose.Types.ObjectId(farmerId) } },
      {
        $project: {
          date: 1,
          startTime: 1,
          endTime: 1,
          crops: 1,
          products: 1,
          location: 1
        }
      },
      { $sort: { date: -1 } }
    ]);

    if (!demos.length) {
      return res.status(404).json({
        success: false,
        message: "No demos found for this farmer"
      });
    }

    /* Format response */
    const formattedDemos = demos.map(d => ({
      date: new Date(d.date).toLocaleDateString("en-GB"),
      startTime: formatTime(d.startTime),
      endTime: d.endTime ? formatTime(d.endTime) : null,
      crops: d.crops,
      products: d.products,
      location: d.location
    }));

    return res.status(200).json({
      success: true,
      data: {
        farmerId,
        totalDemos: formattedDemos.length,
        demos: formattedDemos
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};