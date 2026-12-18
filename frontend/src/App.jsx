import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import { CarbonPage } from "./pages/CarbonIntensity/CarbonPage";
import { MainLayout } from "./components/Layout";
import { HomePageAlt } from "./pages/Home/HomepageAlternative";
import { ProfilePage } from "./pages/Profile/ProfilePage";

// docs: https://reactrouter.com/en/main/start/overview

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/home-alt",
        element: <HomePageAlt />
      },
      {
        path: "/me",
        element: <ProfilePage />,
      },
      {
        path: "/signup",
        element: <SignupPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/carbon/:postcode",
        element: <CarbonPage />,
      },
    ],
  },
]);

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
