import { Link } from "react-router-dom";
import { useState } from "react";

import "./HomePage.css";

export function HomePage() {

  const [postcode, setPostcode] = useState("");
  const [postcodeError, setPostcodeError] = useState("");

  // Logic to handle and show data on Carbon intensity in relation to Postcode
  async function handleSubmit(event) {
      event.preventDefault();
      if (postcode.length > 8 || postcode.length < 5) {
        setPostcodeError(`Your Postcode must be between 5 and 7 characters.`)
        ;
      }
      if (!postcode.includes(" ") || postcode.match(/ /g).length > 1) {
        setPostcodeError(`Your Postcode must include a single space`)
        }
      else {

        setPostcodeError("")
      }

      try {
        // insert logic here for fetching data
      } catch (err) {
        console.error(err);
        setPostcodeError("Your Postcode could not be fetched at this time")
      }
  }

  function handlePostcodeChange(event) {
    setPostcode(event.target.value);
  }

  return (
    <div className="home">
      <h1>WattWise</h1>
      <Link to="/signup">Sign Up</Link>
      <Link to="/login">Log In</Link>
      <div className="centralDisplay">
        <div className="postCodeForm">
          <form onSubmit={handleSubmit}>
            <label htmlFor="postcode">Enter your Postcode:</label><br></br>
              <input
                id="postcode"
                type="postcode"
                value={postcode}
                onChange={handlePostcodeChange}
              />
              <p className="errorMessage">
                {postcodeError}
              </p>
            <input role="submit-button" id="submit" type="submit" value="Submit" />
          </form>
        </div>
      </div>
    </div>
    </>
  );
}
