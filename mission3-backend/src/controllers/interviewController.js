import {
  continueInterview,
  startInterview,
} from "../services/interviewService.js";

export function startMockInterview(req, res) {
  const { jobTitle } = req.body;

  if (!jobTitle || !jobTitle.trim()) {
    return res.status(400).json({ error: "Job title is required." });
  }

  return res.json(startInterview(jobTitle.trim()));
}

export async function respondToInterview(req, res) {
  try {
    const { jobTitle, messages } = req.body;

    if (!jobTitle || !jobTitle.trim()) {
      return res.status(400).json({ error: "Job title is required." });
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Conversation messages are required." });
    }

    const interviewResponse = await continueInterview({
      jobTitle: jobTitle.trim(),
      messages,
    });

    return res.json(interviewResponse);
  } catch (error) {
    console.error("Interview response error:", error);

    if (error.message.includes("Anthropic API key")) {
      return res.status(503).json({ error: error.message });
    }

    return res.status(500).json({ error: "Could not generate interview response." });
  }
}
