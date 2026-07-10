const express = require("express");
const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

const {
    createBin,
    getAllBins,
    getBinById,
    updateBin,
    testAI,
    analyzeBin,
    deleteBin
} = require("../controllers/binController");

// View all bins (Admin & Operator)
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "operator"),
    getAllBins
);

// Test AI (Admin only)
router.get(
    "/test-ai",
    authMiddleware,
    roleMiddleware("admin"),
    testAI
);

// Analyze bin (Admin & Operator)
router.post(
    "/:binId/analyze",
    authMiddleware,
    roleMiddleware("admin", "operator"),
    upload.single("image"),
    analyzeBin
);

// View single bin (Admin & Operator)
router.get(
    "/:binId",
    authMiddleware,
    roleMiddleware("admin", "operator"),
    getBinById
);

// Register new bin (Admin only)
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    createBin
);

// Update bin (Admin only)
router.patch(
    "/:binId",
    authMiddleware,
    roleMiddleware("admin"),
    updateBin
);

// Delete bin (Admin only)
router.delete(
    "/:binId",
    authMiddleware,
    roleMiddleware("admin"),
    deleteBin
);

module.exports = router;