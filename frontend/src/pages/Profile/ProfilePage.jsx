// import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get_user_by_email } from "../../services/users";
import { useNavigate } from "react-router-dom";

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


  return (
    <div className="Profile">
      <h1>Your Profile</h1>
      <p>Your ID: {user.id}</p>
      <p>Your email: {user.email}</p>
    </div>
  );
}
