const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY_2
});
 

async function askGroq2(prompt) {

    const chat = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            {
                role: "user",
                content: prompt
            }
        ]
    });

    return chat.choices[0].message.content;
}

module.exports = askGroq2;