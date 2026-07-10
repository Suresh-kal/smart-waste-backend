const axios = require("axios");
const FormData = require("form-data");

const analyzeImage = async (file) => {
    try {
        if (!file) {
            const response = await axios.post(process.env.AI_API_URL);
            return response.data;
        }

        console.log("File received:", file.originalname);

        const form = new FormData();
        form.append("image", file.buffer, {
            filename: file.originalname,
            contentType: file.mimetype,
        });

        const response = await axios.post(
            "http://127.0.0.1:8000/analyze",
            form,
            {
                headers: form.getHeaders(),
                maxBodyLength: Infinity
            }
        );

        return response.data;

    } catch (error) {
        console.log("Status:", error.response?.status);
        console.log("FastAPI Error:", error.response?.data);
        throw error;
    }
};

module.exports = {
    analyzeImage
};