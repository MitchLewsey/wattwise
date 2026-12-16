import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { expect, vi } from "vitest";import { vi } from "vitest";
import { HomePage } from "../../src/pages/Home/HomePage";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    Link: ({ children, to, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  };
});

describe("Home Page", () => {
  test("displays app header", () => {
    // We need the Browser Router so that the Link elements load correctly
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    const heading = screen.getByText("WattWise");
    expect(heading.textContent).toEqual("WattWise");
  });

  test("Displays a signup link", async () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    const signupLink = screen.getByText("Sign Up");
    expect(signupLink.getAttribute("href")).toEqual("/signup");
  });

  test("Displays a login link", async () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    const loginLink = screen.getByText("Log In");
    expect(loginLink.getAttribute("href")).toEqual("/login");
  });

  test("Displays a search by postcode form", async () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    const postCodeForm = screen.getByRole("textbox");
    expect(postCodeForm.getAttribute('placeholder')).toEqual('Insert Postcode');
  });

  test("Displays error if no space in postcode form", async () => {
    render(<BrowserRouter><HomePage /></BrowserRouter>);

    const user = userEvent.setup();
    const postCodeInputEl = screen.getByLabelText("Enter your Postcode:");
    const submitButtonEl = screen.getByRole("submit-button");

    await user.type(postCodeInputEl, "W4444");
    await user.click(submitButtonEl);

    const errorMessage = screen.getByText("Your Postcode must include a single space");
    expect(errorMessage).toBeDefined();
  });

  test("Displays error with more than 8 characters in postcode form", async () => {
    render(<BrowserRouter><HomePage /></BrowserRouter>);

    const user = userEvent.setup();
    const postCodeInputEl = screen.getByLabelText("Enter your Postcode:");
    const submitButtonEl = screen.getByRole("submit-button");

    await user.type(postCodeInputEl, "W4 444444");
    await user.click(submitButtonEl);

    const errorMessage = screen.getByText("Your Postcode must be between 5 and 8 characters.");
    expect(errorMessage).toBeDefined();
  });

  test("Displays error with less than 5 characters in postcode form", async () => {
    render(<BrowserRouter><HomePage /></BrowserRouter>);

    const user = userEvent.setup();
    const postCodeInputEl = screen.getByLabelText("Enter your Postcode:");
    const submitButtonEl = screen.getByRole("submit-button");

    await user.type(postCodeInputEl, "W4 4");
    await user.click(submitButtonEl);

    const errorMessage = screen.getByText("Your Postcode must be between 5 and 8 characters.");
    expect(errorMessage).toBeDefined();
  });

  test("Displays error if more than one space in postcode form", async () => {
    render(<BrowserRouter><HomePage /></BrowserRouter>);

    const user = userEvent.setup();
    const postCodeInputEl = screen.getByLabelText("Enter your Postcode:");
    const submitButtonEl = screen.getByRole("submit-button");

    await user.type(postCodeInputEl, "W4  4");
    await user.click(submitButtonEl);

    const errorMessage = screen.getByText("Your Postcode must include a single space");
    expect(errorMessage).toBeDefined();
  });

  test("Displays error for incorrect postcode and then removes them upon valid postcode", async () => {
    render(<BrowserRouter><HomePage /></BrowserRouter>);

    const user = userEvent.setup();
    
    const postCodeInputEl = screen.getByLabelText("Enter your Postcode:");
    const submitButtonEl = screen.getByRole("submit-button");

    await user.type(postCodeInputEl, "W4  4");
    await user.click(submitButtonEl);

    const errorEl = screen.getByTestId("error-message");
    expect(errorEl).toBeDefined();

    await user.clear(postCodeInputEl);
    await user.type(postCodeInputEl, "CR2 6XH");
    await user.click(submitButtonEl);

    expect(screen.queryByTestId("error-message")).toBeNull();
  });

});
