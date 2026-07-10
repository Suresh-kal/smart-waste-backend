const Bin = require("../models/Bin");

const getDashboard = async (req, res) => {
    try {
        const bins = await Bin.find();

        const dashboard = {
            totalBins: bins.length,

            empty: 0,
            halfFull: 0,
            full: 0,
            overflowing: 0,

            bins
        };

        bins.forEach((bin) => {
            switch (bin.status) {
                case "EMPTY":
                    dashboard.empty++;
                    break;

                case "HALF-FULL":
                    dashboard.halfFull++;
                    break;

                case "FULL":
                    dashboard.full++;
                    break;

                case "OVERFLOWING":
                    dashboard.overflowing++;
                    break;
            }
        });

        res.status(200).json({
            success: true,
            data: dashboard
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getDashboard
};