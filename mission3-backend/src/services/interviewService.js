import { generateInterviewResponse } from "./claudeService.js";

export const STARTING_QUESTION = "Tell me about yourself.";
export const MINIMUM_QUESTIONS = 6;

export function startInterview(jobTitle) {
  return {
    jobTitle,
    minimumQuestions: MINIMUM_QUESTIONS,
    isComplete: false,
    messages: [
      {
        role: "interviewer",
        content: STARTING_QUESTION,
      },
    ],
  };
}

export async function continueInterview({ jobTitle, messages }) {
  const answeredQuestionCount = messages.filter(
    (message) => message.role === "user"
  ).length;

  const aiResponse = await generateInterviewResponse({
    jobTitle,
    messages,
    answeredQuestionCount,
    minimumQuestions: MINIMUM_QUESTIONS,
  });

  return {
    jobTitle,
    minimumQuestions: MINIMUM_QUESTIONS,
    isComplete: Boolean(aiResponse.isComplete),
    questionCount: aiResponse.questionCount ?? answeredQuestionCount,
    feedback: aiResponse.feedback || "",
    messages: [
      ...messages,
      {
        role: "interviewer",
        content: aiResponse.message,
      },
    ],
  };
}
