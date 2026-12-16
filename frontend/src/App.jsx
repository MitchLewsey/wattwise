import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import CarbonIntensityGraph from "./components/CarbonIntensityGraph";
import { MainLayout } from "./components/Layout";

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
        path: "/signup",
        element: <SignupPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
]);

function App() {
  return (
    <div style={{ backgroundColor: "#111111", minHeight: "100vh", padding: "40px" }}>
      {/* <RouterProvider router={router} /> */}
      <CarbonIntensityGraph />
    </div>
  );
}

export default App;
