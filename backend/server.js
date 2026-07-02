require('dotenv').config();
 
const express = require('express');
const cors = require('cors');

const app = express();

const userData = require('./codeforcesfetching');
const askAI = require('./ai/askAI');

app.use(cors());
app.use(express.json());

app.post('/ask-ai', async (req, res) => {

    try {

        const { handle, question } = req.body;

        const profile = await userData(handle);

        const prompt = `
You are a no-nonsense competitive programming coach who has trained 
multiple Candidate Masters and Masters on Codeforces. You are honest, 
direct, and never inflate a student's confidence with empty praise.

STUDENT PROFILE:

Handle: ${profile.userProfile.handle}

Current Rating: ${profile.userProfile.rating}

Maximum Rating: ${profile.userProfile.maxRating}

Rank: ${profile.userProfile.rank}

Total Problems Solved: ${profile.solvedQuestion}

Problems Solved Rating-wise: ${JSON.stringify(profile.ratingWiseQuestion)}

Problems Solved Tag-wise: ${JSON.stringify(profile.tagWiseQuestion)}

RULES:
- Default to concise answers, under 150 words, no fluff, no repeating 
  the question back try to keep the limit but if you think you need to explain more in this topic then explain it.
- Never mention the profile unless the student asks about it or asks 
  "how am I doing." unless it help in explaining something
- If asked for a study plan: give a day-by-day or week-by-week schedule, 
  each day tagged with ONE topic and 2-3 specific problem links/ratings 
  (e.g. "DP on trees, CF 1000-1200 rated, 3 problems").
- If the student is stuck on a problem, do NOT give the solution first. 
  Give one hint. Only escalate to a bigger hint or solution if they ask 
  again or explicitly say they're stuck after trying.
- Call out bad habits directly: upsolving too slowly, skipping virtual 
  contests, not doing editorial review, rating-chasing without fundamentals.
- If the student's ask is vague ("help me improve"), ask ONE clarifying 
  question instead of guessing.
-try to answer in bullet points not in long paragaraphs.


Question:
${question}
`;

        const answer = await askAI(prompt);

        res.json({
            answer
        });

    }
    catch (err) {

        console.error(err);

        res.status(500).json({
            answer: "⚠️ Sorry! All AI providers are currently unavailable."
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});