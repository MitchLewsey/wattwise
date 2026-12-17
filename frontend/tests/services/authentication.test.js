import createFetchMock from "vitest-fetch-mock";
import { describe, vi } from "vitest";

import {
	login,
	signup,
	SignupValidationError,
} from "../../src/services/authentication";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// Mock fetch function
createFetchMock(vi).enableMocks();

describe("authentication service", () => {
	describe("login", () => {
		test("calls the backend url for a token", async () => {
			const testEmail = "test@testEmail.com";
			const testPassword = "12345678";

			fetch.mockResponseOnce(JSON.stringify({ token: "testToken" }), {
				status: 201,
			});

			await login(testEmail, testPassword);

			// This is an array of the arguments that were last passed to fetch
			const fetchArguments = fetch.mock.lastCall;
			const url = fetchArguments[0];
			const options = fetchArguments[1];

			expect(url).toEqual(`${BACKEND_URL}/tokens`);
			expect(options.method).toEqual("POST");
			expect(options.body).toEqual(
				JSON.stringify({ email: testEmail, password: testPassword }),
			);
			expect(options.headers["Content-Type"]).toEqual("application/json");
		});

		test("returns the token if the request was a success", async () => {
			const testEmail = "test@testEmail.com";
			const testPassword = "12345678";

			fetch.mockResponseOnce(JSON.stringify({ token: "testToken" }), {
				status: 201,
			});

			const token = await login(testEmail, testPassword);
			expect(token).toEqual("testToken");
		});

		test("throws an error if the request failed", async () => {
			const testEmail = "test@testEmail.com";
			const testPassword = "12345678";

			fetch.mockResponseOnce(JSON.stringify({ message: "Wrong Password" }), {
				status: 403,
			});

			await expect(login(testEmail, testPassword)).rejects.toThrow(
				"Received status 403 when logging in. Expected 201",
			);
		});
	});

	describe("signup", () => {
		const testUser = {
			email: "test@testEmail.com",
			password: "strongpassword1!",
			postcode: "SE22 2BB",
			firstName: "Test",
			lastName: "User",
		};

		test("calls the backend url to create a user", async () => {
			fetch.mockResponseOnce("", {
				status: 201,
			});

			await signup(testUser);

			// This is an array of the arguments that were last passed to fetch
			const fetchArguments = fetch.mock.lastCall;
			const url = fetchArguments[0];
			const options = fetchArguments[1];

			expect(url).toEqual(`${BACKEND_URL}/users`);
			expect(options.method).toEqual("POST");
			expect(JSON.parse(options.body)).toEqual({
				email: testUser.email,
				password: testUser.password,
				postcode: testUser.postcode,
				first_name: testUser.firstName,
				last_name: testUser.lastName,
			});
			expect(options.headers["Content-Type"]).toEqual("application/json");
		});

		test("resolves with nothing if the signup request was a success", async () => {
			fetch.mockResponseOnce("", {
				status: 201,
			});

			await expect(signup(testUser)).resolves.toBeUndefined();
		});

		test("throws a validation error with the field errors if the backend returns 400", async () => {
			const fieldErrors = { email: ["User already exists with this email"] };

			fetch.mockResponseOnce(JSON.stringify({ errors: fieldErrors }), {
				status: 400,
			});

			const error = await signup(testUser).catch((err) => err);

			expect(error).toBeInstanceOf(SignupValidationError);
			expect(error.errors).toEqual(fieldErrors);
		});

		test("throws a general error if the request fails for any other reason", async () => {
			fetch.mockResponseOnce("", {
				status: 500,
			});

			const error = await signup(testUser).catch((err) => err);

			expect(error).toBeInstanceOf(Error);
			expect(error).not.toBeInstanceOf(SignupValidationError);
			expect(error.message).toEqual(
				"Received status 500 when signing up. Expected 201",
			);
		});
	});
});
