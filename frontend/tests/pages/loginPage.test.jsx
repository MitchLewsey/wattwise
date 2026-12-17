import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { login } from "../../src/services/authentication";
import { LoginPage } from "../../src/pages/Login/LoginPage";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async() => {
  const actual = await vi.importActual("react-router-dom");
  const useNavigateMock = () => mockNavigate; // Create a mock function for useNavigate
  return {
  ...actual,
    Link: ({ children, to, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
    useNavigate: useNavigateMock };
});

const localStorageMock = (() => {
  let store = {};
  return {
    getItem: vi.fn((key) => store[key] ?? null),
    setItem: vi.fn((key, value) => {
      store[key] = value;
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();

vi.stubGlobal("localStorage", localStorageMock);


// Mocking the login service
vi.mock("../../src/services/authentication", () => {
  const loginMock = vi.fn();
  return { login: loginMock };
});

// Reusable function for filling out login form
async function completeLoginForm() {
  const user = userEvent.setup();

  const emailInputEl = screen.getByLabelText("Email:");
  const passwordInputEl = screen.getByLabelText("Password:");
  const submitButtonEl = screen.getByRole("submit");

  await user.type(emailInputEl, "test@email.com");
  await user.type(passwordInputEl, "1234");
  await user.click(submitButtonEl);
}

describe("Login Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // mock local storage
    Object.defineProperty(window, "localStorage", {
      value: {
        getItem: vi.fn(),
        setItem: vi.fn(),
        removeItem: vi.fn(),
        clear: vi.fn(),
      },
      writable: true,
    });
  });

  test("allows a user to login", async () => {
    render(<BrowserRouter><LoginPage /></BrowserRouter>);

    await completeLoginForm();

    expect(login).toHaveBeenCalledWith("test@email.com", "1234");
  });

  test("navigates to / on successful login", async () => {
    render(<BrowserRouter><LoginPage /></BrowserRouter>)

    login.mockResolvedValue("secrettoken123");

    await completeLoginForm();

    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  test("navigates to /login on unsuccessful login", async () => {
    render(<BrowserRouter><LoginPage /></BrowserRouter>);

    login.mockRejectedValue(new Error("Error logging in"));

    await completeLoginForm();

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});
