import { useState, useEffect } from "react";
import { lookupPostcode } from "../services/carbonIntensityService";
import { LocationMap } from "./LocationMap";

export default function PostcodeMap({ postcode }) {
    const [location, setLocation] = useState(null);

    useEffect(() => {
        if(!postcode) { setLocation(null); return; }
        let cancelled = false;
        lookupPostcode(postcode.trim())
            .then((found) => !cancelled && setLocation(found))
            .catch(() => !cancelled && setLocation(null));
        return () => { cancelled = true; };
    }, [postcode]);

    return location ? <LocationMap location={location} /> : null;
}