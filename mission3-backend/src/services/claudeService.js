import Anthropic from "@anthropic-ai/sdk";
import { config } from "../config/env.js";
import { buildInterviewPrompt } from "../prompts/interviewerPrompt.js";

const anthropic = config.anthropicApiKey
  ? new Anthropic({ apiKey: config.anthropicApiKey })
  : null;

export async function generateInterviewResponse(payload) {
  if (!anthropic) {
    throw new Error(
      "Anthropic API key is not configured. Add ANTHROPIC_API_KEY to mission3-backend/.env."
    );
  }

  const prompt = buildInterviewPrompt(payload);
  const response = await anthropic.messages.create({
    model: config.claudeModel,
    max_tokens: 900,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return parseClaudeResponse(extractText(response));
}

function extractText(response) {
  return response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();
}

function parseClaudeResponse(text) {
  const cleanedText = text
    .replace(/^```json/i, "")
    .replace(/^```/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleanedText);
  } catch {
    return {
      message: cleanedText,
      isComplete: false,
      feedback: "",
    };
  }
}
