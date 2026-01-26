const express = require("express");
const router = express.Router();
const { suggestCategory } = require("../services/geminiService");

router.post("/suggest-category", async (req, res) => {
    try {
        const { description } = req.body;

        if (!description) {
            return res.status(400).json({ message: "Description required" });
        }

        const category = await suggestCategory(description);
console.log("Gemini raw category:", category);
res.json({ category });


    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "AI error" });
    }
});

module.exports = router;
