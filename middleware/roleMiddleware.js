const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        try {

            const userRole = req.user.role;

            if (!allowedRoles.includes(userRole)) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied. You do not have permission to perform this action."
                });
            }

            next();

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }
    };
};

module.exports = roleMiddleware;