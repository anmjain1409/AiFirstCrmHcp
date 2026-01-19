import { useDispatch } from "react-redux";
import { logInteraction } from "../features/interaction/interactionAPI";
import { useState } from "react";

export default function ChatAssistant() {
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const handleChatLog = () => {
    dispatch(
      logInteraction({
        hcp_name: "Dr. Sharma",
        notes: text,
      })
    );
  };

  return (
    <div
      style={{
        width: "50%",
        padding: "20px",
        borderLeft: "1px solid #ccc",
        boxSizing: "border-box",

        overflowX: "hidden",
        wordBreak: "break-word",
        whiteSpace: "pre-wrap",
      }}
    >
      <h2>AI Assistant (Chat)</h2>

      <textarea
        rows={6}
        placeholder="Describe interaction..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%" }}
      />

      <br />
      <br />

      <button onClick={handleChatLog}>Log via Chat</button>
    </div>
  );
}
