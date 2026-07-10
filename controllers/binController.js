const Bin = require("../models/Bin");
const { analyzeImage } = require("../services/aiService");

// Helper function to determine bin status
const getStatus = (fillPercentage) => {
    if (fillPercentage <= 20) return "EMPTY";
    if (fillPercentage <= 50) return "LOW";
    if (fillPercentage <= 80) return "MEDIUM";
    if (fillPercentage <= 95) return "HIGH";

    return "FULL";
};

// Create a new bin
const createBin = async (req, res) => {
    try {
        const {
            binId,
            location,
            latitude,
            longitude
        } = req.body;

        const existingBin = await Bin.findOne({ binId });

        if (existingBin) {
            return res.status(400).json({
                success: false,
                message: "Bin already exists"
            });
        }

        const bin = await Bin.create({
            binId,
            location,
            latitude,
            longitude
        });

        res.status(201).json({
            success: true,
            message: "Bin created successfully",
            data: bin
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all bins
const getAllBins = async (req, res) => {
    try {
        const bins = await Bin.find().sort({ lastUpdated: -1 });

        res.status(200).json({
            success: true,
            count: bins.length,
            data: bins
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get a single bin by binId
const getBinById = async (req, res) => {
    try {
        const { binId } = req.params;

        const bin = await Bin.findOne({ binId });

        if (!bin) {
            return res.status(404).json({
                success: false,
                message: "Bin not found"
            });
        }

        res.status(200).json({
            success: true,
            data: bin
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update fill percentage and status
const updateBin = async (req, res) => {
    try {
        const { binId } = req.params;

        const {
            location,
            latitude,
            longitude
        } = req.body;

        const bin = await Bin.findOne({ binId });

        if (!bin) {
            return res.status(404).json({
                success: false,
                message: "Bin not found."
            });
        }

        if (location !== undefined)
            bin.location = location;

        if (latitude !== undefined)
            bin.latitude = latitude;

        if (longitude !== undefined)
            bin.longitude = longitude;

        await bin.save();

        res.status(200).json({
            success: true,
            message: "Bin updated successfully.",
            data: bin
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// Test AI connection
const testAI = async (req, res) => {
    try {
        const result = await analyzeImage();

        res.status(200).json({
            success: true,
            ai: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const analyzeBin = async (req, res) => {
    try {
        const { binId } = req.params;

        console.log("Bin:", binId);

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image."
            });
        }

        // Send image to AI service
        const aiResult = await analyzeImage(req.file);

        console.log("AI Result:", aiResult);

        // Find the bin
        const bin = await Bin.findOne({ binId });

        if (!bin) {
            return res.status(404).json({
                success: false,
                message: "Bin not found."
            });
        }

        bin.fillPercentage = aiResult.fillPercentage;


bin.status = aiResult.status.toUpperCase();

bin.aiConfidence = aiResult.confidence;
bin.predictionTime = new Date();
bin.lastUpdated = new Date();

await bin.save();

        res.status(200).json({
            success: true,
            message: "Bin updated successfully using AI",
            data: {
                bin,
                ai: aiResult
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const deleteBin = async (req, res) => {
    try {
        const { binId } = req.params;

        const deletedBin = await Bin.findOneAndDelete({ binId });

        if (!deletedBin) {
            return res.status(404).json({
                success: false,
                message: "Bin not found."
            });
        }

        res.json({
            success: true,
            message: "Bin deleted successfully."
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

module.exports = {
    createBin,
    getAllBins,
    getBinById,
    updateBin,
    testAI,
    analyzeBin,
    deleteBin   
};