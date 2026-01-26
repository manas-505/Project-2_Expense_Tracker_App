async function askGemini() {
    const promptInput = document.getElementById("geminiPrompt");
    const resultBox = document.getElementById("geminiResult");

    const description = promptInput.value;

    if (!description) {
        resultBox.innerText = "Please enter a description.";
        return;
    }

    resultBox.innerText = "Thinking... 🤖";

    try {
        const response = await fetch("http://localhost:3000/ai/suggest-category", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ description })
        });

        const data = await response.json();

        resultBox.innerText = "Suggested Category: " + data.category;

    } catch (error) {
        resultBox.innerText = "Error getting AI response.";
        console.error(error);
    }
}
