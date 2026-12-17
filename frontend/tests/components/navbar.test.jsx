import { render, screen } from "@testing-library/react";
import Navbar from "../../src/components/Navbar";
import { BrowserRouter } from "react-router-dom";
import { vi, expect } from "vitest";
import userEvent from "@testing-library/user-event";


vi.mock("../../src/components/Navbar", async () => {
  const actual = await vi.importActual("../../src/components/Navbar")
  return {
    ...actual,
    logOut: vi.fn(),
}});

vi.mock("react-router-dom", async() => {
  const actual = await vi.importActual("react-router-dom");
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return {
  ...actual,
    Link: ({ children, to, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
    useNavigate: useNavigateMock };
});

describe("Navbar", () => {
  test("displays Navbar Links", () => {

    render(
    <BrowserRouter>
      <Navbar/>
    </BrowserRouter>
    );

    const navbar = screen.getByRole("navigation");
    console.log(navbar.textContent)
    expect(navbar).toBeDefined();
    expect(navbar.textContent).toContain("Home")
    expect(navbar.textContent).toContain("Log In")
    expect(navbar.textContent).toContain("Sign Up")
    expect(navbar.textContent).toContain("My Profile")
    expect(navbar.textContent).toContain("Log Out")
  });

  test("Links take you to the correct URL", () => {

    render(
    <BrowserRouter>
      <Navbar/>
    </BrowserRouter>
    );

    const HomeLink = screen.getByText("Home");
    expect(HomeLink.getAttribute("href")).toEqual("/");
    const LoginLink = screen.getByText("Log In");
    expect(LoginLink.getAttribute("href")).toEqual("/login");
    const SignupLink = screen.getByText("Sign Up");
    expect(SignupLink.getAttribute("href")).toEqual("/signup");
    const ProfileLink = screen.getByText("My Profile");
    expect(ProfileLink.getAttribute("href")).toEqual("/me");
    const LogoutLink = screen.getByText("Log Out");
    expect(LogoutLink.getAttribute("href")).toEqual("/");
  });

  test("navbar collapses when X is clicked and expands when Nav>>> is clicked", async () => {
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    // Starts closed with nav >>> button
    const openBtn = screen.getByRole("button", { name: "Nav>>>" });
    expect(openBtn).not.toBeNull();
    await user.click(openBtn);

    // Expand the Navbar, expect the CSS is expanded mode and the open button is not present
    const closeBtn = screen.getByRole("button", { name: "X" });
    const navExpandedContainer = closeBtn.closest(".nav-expanded");
    expect(navExpandedContainer.className).toContain("open");
    expect(screen.queryByRole("button", { name: "Nav>>>" })).toBeNull();

    // Close Navbar again
    await user.click(closeBtn);
    expect(navExpandedContainer.className).toContain("closed");
    expect(screen.queryByRole("button", { name: "Nav>>>" })).not.toBeNull();
  
  });

});

