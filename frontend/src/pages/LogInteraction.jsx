import LogInteractionForm from "../components/LogInteractionForm";
import ChatAssistant from "../components/ChatAssistant";

export default function LogInteraction() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100%",  
      }}
    >
      <LogInteractionForm />
      <ChatAssistant />
    </div>
  );
}
