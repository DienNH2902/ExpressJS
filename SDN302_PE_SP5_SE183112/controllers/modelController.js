const Model = require("../models/model");
const Device = require("../models/device");
const User = require("../models/user");


exports.createModel = async (req, res) => {
  try {
    const { categoryName, categoryDescription } = req.body;
    const newModel = new Model({ categoryName, categoryDescription });
    await newModel.save();
    res.status(201).json(newModel);
  } catch (error) {
    res.status(500).json({ message: "Error creating model", error });
  }
};


exports.getModels = async (req, res) => {
  try {
    const models = await Model.find();
    res.status(200).json(models);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving models", error });
  }
};


exports.getModelById = async (req, res) => {
  try {
    const model = await Model.findById(req.params.id);
    if (!model) return res.status(404).json({ message: " Model not found" });
    res.status(200).json(model);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving model", error });
  }
};


exports.updateModel = async (req, res) => {
  try {
    const { categoryName, categoryDescription } = req.body;
    const updatedModel = await Model.findByIdAndUpdate(
      req.params.id,
      { categoryName, categoryDescription },
      { new: true }
    );
    if (!updatedModel) return res.status(404).json({ message: " Model not found" });
    res.status(200).json(updatedModel);
  } catch (error) {
    res.status(500).json({ message: "Error updating model", error });
  }
};


exports.deleteModel = async (req, res) => {
  try {
    const deletedModel = await Model.findByIdAndDelete(req.params.id);
    if (!deletedModel) {
      return res.status(404).json({ message: " Model not found" });
    }

    await Device.deleteMany({ model: req.params.id });
    
    res.status(200).json({ message: " Model and related device deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting model", error });
  }
};



