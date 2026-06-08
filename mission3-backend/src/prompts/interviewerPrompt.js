export function buildInterviewPrompt({
  jobTitle,
  messages,
  answeredQuestionCount,
  minimumQuestions,
}) {
  const conversation = messages
    .map((message) => {
      const speaker = message.role === "user" ? "Candidate" : "Interviewer";
      return `${speaker}: ${message.content}`;
    })
    .join("\n");

  const shouldGiveFinalFeedback = answeredQuestionCount >= minimumQuestions;

  return `
You are an AI mock job interviewer.

Role the candidate is practising for: ${jobTitle}
Minimum questions before final feedback: ${minimumQuestions}
Candidate answers received so far: ${answeredQuestionCount}

Conversation so far:
${conversation}

Instructions:
- Ask one interview question at a time.
- Keep every question relevant to the role.
- Adapt follow-up questions based on the candidate's answers.
- Do not answer on behalf of the candidate.
- If fewer than ${minimumQuestions} candidate answers have been received, ask the next interview question.
- If ${minimumQuestions} or more candidate answers have been received, end the interview with feedback.
- Final feedback should mention strengths, areas to improve, and practical suggestions.
- Return only valid JSON.

JSON shape:
{
  "message": "The next interviewer question or final feedback.",
  "isComplete": ${shouldGiveFinalFeedback},
  "questionCount": ${answeredQuestionCount},
  "feedback": "Only include feedback when isComplete is true."
}
`;
}
