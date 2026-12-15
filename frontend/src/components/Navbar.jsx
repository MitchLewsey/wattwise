import { useNavigate } from "react-router-dom";
import { useState } from "react";

function NavBar() {
    // const navigate = useNavigate();
    const [expanded, setExpanded] = useState(false)

    function toggleNavBar() {
        setExpanded(!expanded)
    }

    return (
        <div>
            {expanded && <div><button onClick={toggleNavBar}>Toggle to Collapse</button></div>}
            {!expanded && <div><button onClick={toggleNavBar}>Toggle to expand</button></div>}
        </div>
    )
}

export default NavBar;
