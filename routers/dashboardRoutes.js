const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    getDashboard
} = require("../controllers/dashboardController");

// Dashboard (Admin & Operator)
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "operator"),
    getDashboard
);

module.exports = router;