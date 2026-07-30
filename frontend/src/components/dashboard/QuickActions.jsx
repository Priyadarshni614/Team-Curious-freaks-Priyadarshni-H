import { useNavigate } from "react-router-dom";

function QuickActions() {

  const navigate = useNavigate();

  return (
    <div style={{ marginTop: "40px" }}>

      <h2>Quick Actions</h2>

      <button
        onClick={() => navigate("/student/complaint")}
      >
        Submit Complaint
      </button>

      <button style={{ marginLeft: "15px" }}>
        Complaint History
      </button>

    </div>
  );
}

export default QuickActions;