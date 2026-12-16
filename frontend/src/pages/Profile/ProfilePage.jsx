// import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export function ProfilePage() {
  const user_email = localStorage.getItem("email")
  const [user, setUser] = useState({})

  useEffect(() => {
    // Define an async function inside useEffect
    const fetchUser = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/users/email/${user_email}`);
        if (!response.ok) {
          throw new Error('Failed to fetch user');
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        console.log(err.message);
      }
    };
    if (user_email) {
      fetchUser();
    }
  }, [user_email]);


  return (
    <div className="Profile">
      <h1>Your Profile</h1>
      <p>Your ID: {user.id}</p>
      <p>Your email: {user.email}</p>
    </div>
  );
}
