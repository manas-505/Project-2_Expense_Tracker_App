const { GoogleGenAI } = require("@google/genai");

// API key is automatically read from process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({});

async function suggestCategory(description) {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing");
    }

    const prompt = `
You are an expense categorization assistant.
Return ONLY ONE word from this list:
Food, Travel, Shopping, Entertainment, Medical, Education, Bills, Other

Expense: "${description}"
`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
    });

    return response.text.trim();
}

module.exports = { suggestCategory };
