import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/explain", async (req, res) => {
  try {
    const { code, level } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({ error: "Code is required." });
    }

    const prompt = `
You are a helpful programming tutor.
Explain the following code for a ${level || "beginner"} programmer.
Be clear, simple, and educational.
Include:
1. What the code does
2. Important concepts used
3. A short summary

Code:
${code}
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a patient coding tutor."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    });

    const explanation = response.choices[0].message.content;
    res.json({ explanation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});