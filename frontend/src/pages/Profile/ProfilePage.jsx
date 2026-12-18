// import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get_user_by_email } from "../../services/users";
import { useNavigate } from "react-router-dom";
import './ProfilePage.css'

export function ProfilePage() {
  const navigate = useNavigate();

  const user_email = localStorage.getItem("email")
  const [user, setUser] = useState({})

  useEffect(() => {
    // Define an async function inside useEffect
    const fetchUser = async () => {
      try {
        const response = await get_user_by_email(user_email);
        setUser(response);
      } catch (err) {
        console.log(err.message);
      }
    };
    if (user_email) {
      fetchUser();
    } else {
      navigate("/login")
    }
  }, [user_email, navigate]);

  if (!user_email)
    return null;
  
  return (
    <div className="profile">
      <div className="profile-container">
        <h1>Your Profile</h1>
        <div className="details-container">
          <p>Your ID: {user.id}</p>
          <p>Your email: {user.email}</p>
        </div>
      <div className="dashboard-container">

        {/* TO EDIT */}
        Place Pre-loaded graph of postcode carbon intensity here
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEg0wtDrm5bXrmx0Vx9Hy4J5udS90OonisTqxfuNdyuw&s=10"></img>

      </div>
    </div>
  </div>
  );
}
