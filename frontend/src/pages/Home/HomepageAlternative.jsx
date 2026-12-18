import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as THREE from "three";
import GLOBE from "vanta/dist/vanta.globe.min";
import LineGraph from "../../components/CarbonIntensityGraph";
import "./HomePageAlt.css";

export function HomePageAlt() {
  const [postcode, setPostcode] = useState("");
  const [submittedPostcode, setSubmittedPostcode] = useState("");
  const [postcodeError, setPostcodeError] = useState([]);

  const vantaRef = useRef(null);
  const vantaEffectRef = useRef(null);

  useEffect(() => {
    if (!vantaEffectRef.current && vantaRef.current) {
      vantaEffectRef.current = GLOBE({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0xb0306f,
        backgroundColor: 0x101215,
      });
      requestAnimationFrame(() => {
      vantaEffectRef.current?.resize();
    });
    }

    return () => {
      if (vantaEffectRef.current) {
        vantaEffectRef.current.destroy();
        vantaEffectRef.current = null;
      }
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const value = postcode.trim();

    if (value.length > 8 || value.length < 5) {
      setPostcodeError(["Your Postcode must be between 5 and 8 characters."]);
      return;
    }
    if (!value.includes(" ") || (value.match(/ /g) || []).length > 1) {
      setPostcodeError(["Your Postcode must include a single space."]);
      return;
    }

    const cleanPostcode = value.toUpperCase();
    setPostcodeError([]);
    setPostcode(cleanPostcode);
    setSubmittedPostcode(cleanPostcode);
  }

  return (
    <div className="alt-home-wrapper">
      <section className="alt-hero">
        {/* Left side: Vanta.js Globe */}
        <div className="alt-hero-left" ref={vantaRef} />

        {/* Right side: Slate panel with header, auth buttons & postcode form */}
        <div className="alt-hero-right">
          <div className="alt-top-bar">
            <h1 className="alt-brand">WattWise</h1>
            <div className="alt-auth-buttons">
              <Link to="/login" className="alt-btn alt-btn-secondary">
                Log In
              </Link>
              <Link to="/signup" className="alt-btn alt-btn-primary">
                Sign Up
              </Link>
            </div>
          </div>

          <div className="alt-form-container">
            <h2 className="alt-headline">
              Check your local carbon intensity
            </h2>
            <p className="alt-subtext">
              Enter your UK postcode to view the 48-hour electricity forecast
              for your region.
            </p>

            <form className="alt-postcode-form" onSubmit={handleSubmit}>
              <label htmlFor="postcode" className="alt-label">
                Postcode
              </label>
              <div className="alt-input-row">
                <input
                  id="postcode"
                  className="alt-input"
                  placeholder="e.g. EC1A 5QT"
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                />
                <button
                  role="submit-button"
                  id="submit"
                  type="submit"
                  className="alt-btn alt-btn-primary alt-submit-btn"
                >
                  Check
                </button>
              </div>

              {postcodeError.map((err) => (
                <p
                  className="alt-error-message"
                  data-testid="error-message"
                  key={err}
                >
                  {err}
                </p>
              ))}
            </form>
          </div>
        </div>
      </section>

      {/* Graph renders below only after submitting a valid postcode */}
      {submittedPostcode && (
        <section className="alt-graph-section">
          <LineGraph postcode={submittedPostcode} />
        </section>
      )}
    </div>
  );
}