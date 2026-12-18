// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function login(email, password) {
	const payload = {
		email: email,
		password: password,
	};

	const requestOptions = {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	};

	const response = await fetch(`${BACKEND_URL}/tokens`, requestOptions);

	// docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/201
	if (response.status === 201) {
		let data = await response.json();
		return data.token;
	} else {
		throw new Error(
			`Received status ${response.status} when logging in. Expected 201`,
		);
	}
}

/**
 * Thrown when the backend rejects a sign up with a 400.
 *
 * It carries the field messages in `errors`, for example
 * { email: ["User already exists with this email"] }, so the sign up page
 * can show each one under its field. Any other failure throws a plain Error,
 * which the page shows as a single general message.
 */

export class SignupValidationError extends Error {
	constructor(errors) {
		super("Signup validation failed");
		this.errors = errors;
		this.name = "SignupValidationError";
	}
}

export async function signup({
	email,
	password,
	postcode,
	firstName,
	lastName,
}) {
	const payload = {
		email: email,
		password: password,
		postcode: postcode,
		first_name: firstName,
		last_name: lastName,
	};

	const requestOptions = {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	};

	const response = await fetch(`${BACKEND_URL}/users`, requestOptions);

	// docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/201
	if (response.status === 201) {
		return;
	} else if (response.status === 400) {
		const data = await response.json();
		throw new SignupValidationError(data.errors);
	} else {
		throw new Error(
			`Received status ${response.status} when signing up. Expected 201`,
		);
	}
}
