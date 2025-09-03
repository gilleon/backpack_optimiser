import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const OLLAMA_API_URL = "http://golem:11434/api/chat";
const MODEL = "gpt-oss:120b";
const SYSTEM_MESSAGE = `You are a backpacking gear optimizer. Given trip type, climate, weight limit, and destination, return a packing list grouped by priority: essential, optional, luxury. Each item should include an estimated weight (kg) and a category. Consider destination-specific requirements. Respond ONLY with valid JSON in this exact format:
{
  "essential": [{ "item": "Water bottle", "weight": 0.5, "category": "hydration" }],
  "optional": [{ "item": "Camp chair", "weight": 1.2, "category": "comfort" }],
  "luxury": [{ "item": "Portable speaker", "weight": 0.3, "category": "entertainment" }]
}`;

app.post("/api/packing-list", async (req, res) => {
  const { tripType, climate, weightLimit, destination } = req.body;

  try {
    console.log("Making request to Ollama...");
    console.log("Trip details:", { tripType, climate, weightLimit, destination });
    
    const response = await axios.post(OLLAMA_API_URL, {
      model: MODEL,
      stream: false,
      messages: [
        {
          role: "system",
          content: SYSTEM_MESSAGE,
        },
        {
          role: "user",
          content: `Trip type: ${tripType}, Climate: ${climate}, Weight limit: ${weightLimit}kg, Destination: ${destination}. Provide a JSON packing list optimized for this specific destination and climate conditions.`
        }
      ],
    }, {
      timeout: 60000
    });

    console.log("Ollama response:", response.data);

    const content = response.data.message.content;
    const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const packingList = JSON.parse(cleanContent);
    
    res.json(packingList);
    
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to generate packing list',
      details: error.message 
    });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backpack Optimizer API running on port ${PORT}`);
});