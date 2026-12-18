import PostCodeForm from "../../components/PostCodeForm";
import "./HomePage.css";
import CarbonIntensityGraph from "../../components/CarbonIntensityGraph"
import PostcodeMap from "../../components/PostcodeMap";
import { useState, useEffect } from "react";

export function HomePage() {
  
  const [ postcode, setPostcode ] = useState("")
  const [ pagePostcode, setPagePostcode ] = useState("")
  
    useEffect(() => {
      setPostcode(pagePostcode);
    }, [pagePostcode]);

  return (
    <>
      <h1>WattWise</h1>
      <div className="centralDisplay">
        <PostCodeForm postCodeSetter={setPagePostcode}/>
        <CarbonIntensityGraph postcode={postcode} />
        <PostcodeMap postcode={postcode} />
      </div>
    </>
  );
}
