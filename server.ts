import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/ai-search", async (req, res) => {
    const body = req.body ?? {};
    const query = typeof body.query === "string" ? body.query.trim() : "";
    const category = typeof body.category === "string" ? body.category.trim() : "Stays";
    const checkIn = typeof body.checkIn === "string" ? body.checkIn : "";
    const checkOut = typeof body.checkOut === "string" ? body.checkOut : "";
    const adults = Number.isFinite(Number(body.adults)) ? Number(body.adults) : 2;
    const children = Number.isFinite(Number(body.children)) ? Number(body.children) : 0;
    const rooms = Number.isFinite(Number(body.rooms)) ? Number(body.rooms) : 1;
    const currency = typeof body.currency === "string" ? body.currency : "INR";

    if (!query || query.length < 2) {
      return res.status(400).json({
        error: "Please enter a destination or describe the stay you are looking for.",
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "AI Search requires a configured Gemini API key in Settings > Secrets.",
      });
    }

    try {
      const prompt = [
        `User smart travel search in "${category}" tab:`,
        `Query: "${query}"`,
        `Dates: ${checkIn && checkOut ? `${checkIn} to ${checkOut}` : "3 nights (flexible dates)"}`,
        `Party: ${adults} adults, ${children} children, ${rooms} room(s)`,
        `Display Currency: ${currency}`,
        `Parse the user's intent cleanly, suggest exactly 3 top realistic ${category.toLowerCase()} matches matching their location, vibe, amenities, and budget in ${currency} (Booking.com guest rating score between 8.2 and 9.5), and include a 3-step quick itinerary where each activity is short (2 to 4 words max, e.g. "Stay in North Goa", "Explore Beaches", "Enjoy Local Food").`,
      ].join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are a structured travel search assistant for Booking.com. Return exactly 3 realistic top stay matches with Booking.com guest scores (8.2 to 9.5), concise 2-item highlights (e.g. 'Free Wi-Fi · Beachfront'), short cancellation notes, and a 3-step itinerary.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              parsedIntent: {
                type: Type.OBJECT,
                properties: {
                  destination: { type: Type.STRING },
                  maxBudgetPerNight: { type: Type.STRING },
                  vibeSummary: { type: Type.STRING },
                  keyAmenities: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  daysLabel: { type: Type.STRING },
                },
                required: [
                  "destination",
                  "maxBudgetPerNight",
                  "vibeSummary",
                  "keyAmenities",
                  "daysLabel",
                ],
              },
              quickItinerary: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    dayLabel: { type: Type.STRING },
                    activity: { type: Type.STRING },
                  },
                  required: ["dayLabel", "activity"],
                },
              },
              results: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    neighborhood: { type: Type.STRING },
                    distanceLabel: { type: Type.STRING },
                    ratingScore: { type: Type.NUMBER },
                    ratingWord: { type: Type.STRING },
                    reviewCount: { type: Type.INTEGER },
                    pricePerNight: { type: Type.INTEGER },
                    currencyCode: { type: Type.STRING },
                    highlights: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    cancellationNote: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "name",
                    "neighborhood",
                    "distanceLabel",
                    "ratingScore",
                    "ratingWord",
                    "reviewCount",
                    "pricePerNight",
                    "currencyCode",
                    "highlights",
                    "cancellationNote",
                  ],
                },
              },
            },
            required: ["parsedIntent", "quickItinerary", "results"],
          },
        },
      });

      const raw = (response.text ?? "{}").trim();
      const parsed = JSON.parse(raw);
      return res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : "AI Search request failed.";
      console.error("AI Search error:", message);
      return res.status(502).json({
        error: "Unable to complete AI trip search right now. Please try again.",
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
