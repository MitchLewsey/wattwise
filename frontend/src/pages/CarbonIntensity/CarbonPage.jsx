import { useParams, useNavigate } from "react-router-dom";
import CarbonIntensityGraph from "../../components/CarbonIntensityGraph";
import "../../components/CarbonGraph.css";
import "./CarbonPage.css"

export function CarbonPage() {
  const { postcode } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "32px 20px" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "16px",
          padding: "8px 16px",
          borderRadius: "6px",
          border: "1px solid #3A3F46",
          backgroundColor: "#272B31",
          color: "#E6E9EC",
          cursor: "pointer",
        }}
      >
        ← Change postcode
      </button>

      <CarbonIntensityGraph postcode={postcode} />
    </div>
  );
}