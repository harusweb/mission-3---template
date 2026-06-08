import { useState } from "react";
import { Loader2, RotateCcw, Send } from "lucide-react";
import MessageBubble from "../components/MessageBubble.jsx";
import { BOT_AVATAR_URL, BOT_NAME } from "../constants/bot.js";
import { sendInterviewAnswer } from "../services/interviewApi.js";

function InterviewPage() {
  const [jobTitle, setJobTitle] = useState("Junior Developer");
  const [answer, setAnswer] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "interviewer",
      content: "Tell me about yourself.",
    },
  ]);
  const [isStarted, setIsStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const answeredCount = messages.filter((message) => message.role === "user")
    .length;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!answer.trim() || isComplete) {
      return;
    }

    const nextMessages = [
      ...messages,
      {
        role: "user",
        content: answer.trim(),
      },
    ];

    setMessages(nextMessages);
    setAnswer("");
    setIsStarted(true);
    setIsLoading(true);
    setError("");

    try {
      const interview = await sendInterviewAnswer({
        jobTitle: jobTitle.trim(),
        messages: nextMessages,
      });

      setMessages(interview.messages);
      setIsComplete(interview.isComplete);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        role: "interviewer",
        content: "Tell me about yourself.",
      },
    ]);
    setAnswer("");
    setError("");
    setIsStarted(false);
    setIsComplete(false);
  };

  return (
    <main className="app-shell">
      <section className="interview-panel" aria-label="AI mock interview">
        <header className="panel-header">
          <div className="bot-title">
            <img src={BOT_AVATAR_URL} alt="" className="bot-title-photo" />
            <h1>{BOT_NAME}</h1>
          </div>
          <button className="reset-button" type="button" onClick={handleReset}>
            <RotateCcw size={18} />
            <span>Reset</span>
          </button>
        </header>

        <div className="job-row">
          <label htmlFor="job-title">Job title</label>
          <input
            id="job-title"
            value={jobTitle}
            onChange={(event) => setJobTitle(event.target.value)}
            placeholder="Junior Developer"
          />
        </div>

        <div className="progress-row">
          {isComplete ? "Interview complete" : `${answeredCount}/6 answers`}
        </div>

        <div className="conversation" aria-live="polite">
          {messages.map((message, index) => (
            <MessageBubble key={`${message.role}-${index}`} message={message} />
          ))}

          {isLoading && (
            <div className="message message-ai">
              <div className="message-icon" aria-hidden="true">
                <img src={BOT_AVATAR_URL} alt="" className="bot-avatar" />
              </div>
              <div className="message-content">
                <span className="message-label">{BOT_NAME}</span>
                <p>
                  <Loader2 className="spin inline-loader" size={16} />
                  Thinking...
                </p>
              </div>
            </div>
          )}
        </div>

        {error && <p className="error-text">{error}</p>}

        <form className="answer-row" onSubmit={handleSubmit}>
          <textarea
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder={
              isComplete
                ? "Interview complete"
                : isStarted
                  ? "Type your answer"
                  : "Type your answer"
            }
            disabled={isLoading || isComplete}
            rows={5}
          />
          <button
            type="submit"
            disabled={isLoading || isComplete || !answer.trim()}
          >
            <Send size={18} />
            <span>Submit</span>
          </button>
        </form>
      </section>
    </main>
  );
}

export default InterviewPage;
