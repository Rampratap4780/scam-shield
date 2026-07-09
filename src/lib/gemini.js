import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function analyzeMessageForScam(message, linkInfo = null) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  let linkContext = "";
  if (linkInfo && linkInfo.hasLinks) {
    linkContext = `\n\nLink Analysis Results:\n${linkInfo.linkResults
      .map(
        (l) =>
          `- URL: ${l.originalUrl} (resolved to: ${l.finalUrl}) — ${
            l.isMalicious
              ? `⚠️ CONFIRMED MALICIOUS (${l.threatType})`
              : "not found in known threat databases, but still analyze the domain name for suspicious patterns (e.g. misspelled brand names, unusual TLDs like .xyz/.top, government-lookalike domains)"
          }`
      )
      .join("\n")}`;
  }

  const prompt = `You are a fraud detection AI trained to identify scam messages, especially "digital arrest" scams, UPI fraud, courier scams, and lottery scams common in India.

Analyze the following message and respond ONLY with a valid JSON object (no markdown, no backticks, no extra text) in exactly this format:

{
  "riskScore": <number between 0-100>,
  "riskLevel": "<Low|Medium|High>",
  "redFlags": [<array of specific suspicious phrases or patterns found, as strings>],
  "reasoning": "<2-3 sentence explanation in simple language, understandable by a common citizen>"
}

Scoring guide:
- 0-30: Low risk (normal message, no scam indicators)
- 31-65: Medium risk (some suspicious elements, caution advised)
- 66-100: High risk (strong scam indicators, likely fraud)

Common red flags to look for: urgency/threats, impersonation of police/CBI/ED/customs officials, requests for money transfer or OTP, threats of arrest or legal action, requests to stay on video call, mentions of "digital arrest", fake courier/parcel with illegal items, lottery/prize winnings, requests for personal banking details, and suspicious or malicious links.

If any link is confirmed malicious, the riskScore MUST be 90 or above regardless of message text.
${linkContext}

Message to analyze: "${message}"`;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    const cleanedText = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleanedText);
    return parsed;
  } catch (error) {
    console.error("Gemini analysis error:", error.message, error);
    throw new Error("Failed to analyze message with AI: " + error.message);
  }
}