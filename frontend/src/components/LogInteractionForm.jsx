import { useDispatch, useSelector } from "react-redux";
import { logInteraction } from "../features/interaction/interactionAPI";

export default function LogInteractionForm() {
  const dispatch = useDispatch();
  const { loading, result, error } = useSelector(
    (state) => state.interaction
  );

  const handleSubmit = () => {
    dispatch(
      logInteraction({
        hcp_name: "Dr. Sharma",
        notes: "Discussed product efficacy and dosage",
      })
    );
  };

  return (
    <div
      style={{
        width: "50%",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <h2>Log HCP Interaction (Form)</h2>

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Logging..." : "Submit Interaction"}
      </button>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}

      {result && (
        <pre
          style={{
            marginTop: "20px",
            maxWidth: "100%",
            whiteSpace: "pre-wrap",   
            wordBreak: "break-word",
            overflowWrap: "break-word",
          }}
        >
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
