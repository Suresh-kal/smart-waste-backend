const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    getUsers,
    createOperator,
    deleteUser,
    toggleUserStatus
} = require("../controllers/userController");

router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    getUsers
);

router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    createOperator
);

router.patch(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    toggleUserStatus
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteUser
);

module.exports = router;