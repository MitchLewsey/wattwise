import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { useNavigate, BrowserRouter } from "react-router-dom";
import {
	signup,
	SignupValidationError,
} from "../../src/services/authentication";
import { SignupPage } from "../../src/pages/Signup/SignupPage";

// Mocking React Router's useNavigate function
vi.mock("react-router-dom", async () => {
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
		useNavigate: useNavigateMock,
	};
});

// Mocking the signup service
vi.mock("../../src/services/authentication", async () => {
	const actual = await vi.importActual("../../src/services/authentication");
	return { ...actual, signup: vi.fn() };
});

const testUser = {
	email: "test@testEmail.com",
	password: "strongpassword1!",
	postcode: "SE22 2BB",
	firstName: "Test",
	lastName: "User",
};

// Reusable function for filling out signup form
async function completeSignupForm() {
	const user = userEvent.setup();

	const emailInputEl = screen.getByLabelText("Email:");
	const passwordInputEl = screen.getByLabelText("Password:");
	const postcodeInputEl = screen.getByLabelText("Postcode:");
	const firstNameInputEl = screen.getByLabelText("First name:");
	const lastNameInputEl = screen.getByLabelText("Last name:");
	const submitButtonEl = screen.getByRole("submit-button");

	await user.type(emailInputEl, testUser.email);
	await user.type(passwordInputEl, testUser.password);
	await user.type(postcodeInputEl, testUser.postcode);
	await user.type(firstNameInputEl, testUser.firstName);
	await user.type(lastNameInputEl, testUser.lastName);
	await user.click(submitButtonEl);
}

describe("Signup Page", () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	test("allows a user to signup", async () => {
		render(
			<BrowserRouter>
				<SignupPage />
			</BrowserRouter>,
		);

		await completeSignupForm();

		expect(signup).toHaveBeenCalledWith(testUser);
	});

	test("navigates to /login on successful signup", async () => {
		render(
			<BrowserRouter>
				<SignupPage />
			</BrowserRouter>,
		);

		const navigateMock = useNavigate();

		await completeSignupForm();

		expect(navigateMock).toHaveBeenCalledWith("/login");
	});

	test("shows field errors and keeps the form values if signup is rejected", async () => {
		signup.mockRejectedValue(
			new SignupValidationError({
				email: ["User already exists with this email"],
				password: ["This password is too short."],
			}),
		);

		render(
			<BrowserRouter>
				<SignupPage />
			</BrowserRouter>,
		);
		const navigateMock = useNavigate();

		await completeSignupForm();

		await screen.findByText("User already exists with this email");
		await screen.findByText("This password is too short.");

		expect(screen.getByLabelText("Email:").value).toEqual(testUser.email);
		expect(screen.getByLabelText("First name:").value).toEqual(
			testUser.firstName,
		);
		expect(navigateMock).not.toHaveBeenCalledWith("/login");
	});

	test("shows a general error if signup fails for any other reason", async () => {
		signup.mockRejectedValue(new Error("Error signing up"));

		render(
			<BrowserRouter>
				<SignupPage />
			</BrowserRouter>,
		);
		const navigateMock = useNavigate();

		await completeSignupForm();

		await screen.findByText("Something went wrong. Please try again.");
		expect(
			screen.queryByText("User already exists with this email"),
		).toBeNull();
		expect(navigateMock).not.toHaveBeenCalledWith("/login");
	});
});
