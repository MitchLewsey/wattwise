import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import CarbonIntensityGraph from "./components/CarbonIntensityGraph";

// docs: https://reactrouter.com/en/main/start/overview
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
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
