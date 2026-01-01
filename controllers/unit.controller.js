const Unit = require("../models/unit");

exports.addUnit = async (req, res) => {
  try {
    const {
      name,
      type,
      baseUnit,
      conversionValue,
      description,
      isEditableByUser,
    } = req.body;
    const existing = await Unit.findOne({ name });
    if (existing)
      return res.status(400).json({ message: "Unit already exists." });

    const newUnit = new Unit({
      name,
      type,
      baseUnit,
      conversionValue,
      description,
      isEditableByUser,
    });

    await newUnit.save();
    return res
      .status(201)
      .json({ message: "Unit added successfully", unit: newUnit });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

exports.updateUnit = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedUnit = await Unit.findByIdAndUpdate(id, updates, {
      new: true,
    });
    if (!updatedUnit)
      return res.status(404).json({ message: "Unit not found" });

    return res
      .status(200)
      .json({ message: "Unit updated successfully", unit: updatedUnit });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

exports.getAllUnits = async (req, res) => {
  try {
    const units = await Unit.find().sort({ createdAt: 1 });
    return res
      .status(200)
      .json({
        success: true,
        data: units,
        message: " units fetchjed successfully",
      });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

exports.deleteUnit = async (req, res) => {
  try {
    const { id } = req.params;

    const unit = await Unit.findById(id);
    if (!unit) {
      return res.status(404).json({ message: "Unit not found" });
    }

    // Optional safety: system units protect
    // if (unit.isEditableByUser === false) {
    //   return res.status(403).json({
    //     message: "This unit cannot be deleted",
    //   });
    // }

    await Unit.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Unit deleted successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};