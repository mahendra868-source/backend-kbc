import farmerModel from "../models/farmer.model.js";
import SalesOfficer from "../models/salesOfficer.model.js";

export const toggleLocationStatus = async (req, res) => {
  try {
    const { state, district, tehsil, village, postOffice, pincode, status } = req.body;

    if (!state || !district || !pincode) {
      return res.status(400).json({
        success: false,
        message: "State, district, and pincode are required"
      });
    }

    const locationMatch = {
      "address.state": state,
      "address.district": district,
      "address.pincode": pincode
    };

    if (tehsil) locationMatch["address.tehsil"] = tehsil;
    if (village) {
      locationMatch.$or = [
        { "address.village": village },
        { "address.city": village }
      ];
    }
    if (postOffice) locationMatch["address.postOffice"] = postOffice;

    const newStatus = status === "Blocked" ? "Block" : "Active";
    const isActive = status !== "Blocked";

    console.log("📍 Location Toggle Request:", { state, district, tehsil, village, postOffice, pincode, status });
    console.log("🔍 Farmer Match Query:", JSON.stringify(locationMatch, null, 2));
    
    const [farmersUpdated, officersUpdated] = await Promise.all([
      farmerModel.updateMany(
        locationMatch,
        { $set: { status: newStatus } }
      ),
      SalesOfficer.updateMany(
        {
          "location.state": state,
          "location.district": district,
          "location.pincode": pincode,
          ...(tehsil && { "location.tehsil": tehsil }),
          ...(village && { "location.city": village }),
          ...(postOffice && { "location.postOffice": postOffice })
        },
        { $set: { isActive } }
      )
    ]);

    console.log("✅ Update Results:", {
      farmersModified: farmersUpdated.modifiedCount,
      officersModified: officersUpdated.modifiedCount
    });

    return res.status(200).json({
      success: true,
      message: `Location ${status === "Blocked" ? "blocked" : "unblocked"} successfully`,
      data: {
        farmersBlocked: farmersUpdated.modifiedCount,
        officersBlocked: officersUpdated.modifiedCount,
        totalAffected: farmersUpdated.modifiedCount + officersUpdated.modifiedCount
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to toggle location status"
    });
  }
};
