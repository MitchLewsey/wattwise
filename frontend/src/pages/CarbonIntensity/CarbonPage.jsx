import { useParams } from "react-router-dom";
import CarbonIntensityGraph from "../../components/CarbonIntensityGraph";
import "../../components/CarbonGraph.css";
import "./CarbonPage.css"
import PostCodeForm from "../../components/PostCodeForm";
import { useState, useEffect } from "react";

export function CarbonPage() {
  const { postcode } = useParams();
  const [ pagePostcode, setPagePostcode ] = useState(postcode)

  useEffect(() => {
    setPagePostcode(postcode);
  }, [postcode]);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "32px 20px" }}>
      <PostCodeForm postCodeSetter={setPagePostcode}/>
      <CarbonIntensityGraph postcode={pagePostcode} />
    </div>
  );
}