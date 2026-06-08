import { User } from "lucide-react";
import { BOT_AVATAR_URL, BOT_NAME } from "../constants/bot.js";

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`message ${isUser ? "message-user" : "message-ai"}`}>
      <div className="message-icon" aria-hidden="true">
        {isUser ? (
          <User size={18} />
        ) : (
          <img src={BOT_AVATAR_URL} alt="" className="bot-avatar" />
        )}
      </div>
      <div className="message-content">
        <span className="message-label">{isUser ? "Me" : BOT_NAME}</span>
        <p>{message.content}</p>
      </div>
    </div>
  );
}

export default MessageBubble;
