import { Link } from "react-router-dom";
import { useState } from "react";
import { lookupPostcode } from "../../services/carbonIntensityService";
import { LocationMap } from "../../components/LocationMap";

import "./HomePage.css";

export function HomePage() {

  const [postcode, setPostcode] = useState("");
  const [postcodeError, setPostcodeError] = useState([]);
  const [location, setLocation] = useState(null); // location starts empy and setLocation
  // updates it and redraws the page

  // Logic to handle and show data on Carbon intensity in relation to Postcode
  async function handleSubmit(event) {
      event.preventDefault();
      if (postcode.length > 8 || postcode.length < 5) {
        if (postcodeError.includes("Your Postcode must be between 5 and 8 characters.")){
          return;
        } else {
        let errors = [...postcodeError]
        setPostcodeError([...errors, `Your Postcode must be between 5 and 8 characters.`])
        }
      }
      else if (!postcode.includes(" ") || postcode.match(/ /g).length > 1) {
        if (postcodeError.includes("Your Postcode must include a single space")){
          return;
        } else {
          let errors = [...postcodeError]
          setPostcodeError([...errors, `Your Postcode must include a single space`])
        }
      }
      else {
        setPostcodeError([])
      }

      try {
        // insert logic here for fetching data
        const found = await lookupPostcode(postcode.trim()).catch(() => null);
        setLocation(found)
        if (!found) {
          setPostcodeError((errors) =>
            errors.length ? errors : ["Your Postcode could not be found"]
          );
        }
      } catch (err) {
        console.error(err);
        setPostcodeError(["Your Postcode could not be fetched at this time"])
      }
  }

  function handlePostcodeChange(event) {
    setPostcode(event.target.value);
  }

  return (
    <>
      <h1>WattWise</h1>
      <Link to="/signup">Sign Up</Link>
      <Link to="/login">Log In</Link>
      <div className="centralDisplay">
        <div className="postCodeForm">
          <form onSubmit={handleSubmit}>
            <label htmlFor="postcode">Enter your Postcode:</label><br></br>
              <input
                id="postcode"
                placeholder="Insert Postcode"
                type="postcode"
                value={postcode}
                onChange={handlePostcodeChange}
              />
                {postcodeError.map((e) => {
                  return <p className="errorMessage" data-testid="error-message" key={e}>{e}</p>;
                })}
            <input role="submit-button" id="submit" type="submit" value="Submit" />
          </form>
          {/* Only show the map once there's a location*/}
          {location && <LocationMap location={location}/>}
        </div>
      </div>
    </>
  );
}
