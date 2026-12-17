import { Link, useNavigate} from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

function NavBar() {
    const [expanded, setExpanded] = useState(false)
    const navigate = useNavigate();

    function toggleNavBar() {
        setExpanded((prev) => !prev)
    }

    function logOut() {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        navigate("/");
    }

    const Links = [
        {linkText :"Home", route:"/"},
        {linkText :"My Profile", route:"/me"},
        {linkText :"Sign Up", route:"/signup"},
        {linkText: "Log In", route:"/login"},
    ]

    return (

        <nav className="nav">
            <div className={`nav-expanded ${expanded ? "open" : "closed"}`}>
                <button className="close-nav-btn" onClick={toggleNavBar}>X</button>
                <h2 className="nav-header">Navigation</h2>
                <div className="link-container">
                    {Links.map((e) => {
                        return <div key={e} className="link"><Link to={e.route}>{e.linkText}</Link></div>
                    })}
                    <div className="link"><Link onClick={logOut} to="/">Log Out</Link></div>
                </div>
            </div>

            {!expanded && <div className="nav-collapsed">
                <button className="open-nav-btn" onClick={toggleNavBar}>Nav&gt;&gt;&gt;</button>
            </div>}
        </nav>
    )
}

export default NavBar;
