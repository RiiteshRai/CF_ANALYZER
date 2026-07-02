const askGroq1 = require("./groq1");
const askGroq2 = require("./groq2");
const askGemini = require("./gemini");

async function askAI(prompt) {

    const providers = [
        askGroq1,
        askGroq2,
        askGemini
    ];

    for (const provider of providers) {

        try {
            return await provider(prompt);
        }
        catch (err) {
            console.log(provider.name + " failed");
        }

    }

    throw new Error("All AI providers failed.");
}

module.exports = askAI;