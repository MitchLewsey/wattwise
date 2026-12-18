import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup, SignupValidationError } from "../../services/authentication";

function FieldErrors({ errors }) {
	if (!errors) return null;

	return (
		<ul>
			{errors.map((error, index) => (
				<li key={index}>{error}</li>
			))}
		</ul>
	);
}

export function SignupPage() {
	const [formValues, setFormValues] = useState({
		email: "",
		password: "",
		postcode: "",
		firstName: "",
		lastName: "",
	});
	const [fieldErrors, setFieldErrors] = useState({});
	const [generalError, setGeneralError] = useState("");
	const navigate = useNavigate();

	function handleChange(event) {
		const { name, value } = event.target;
		setFormValues((prev) => ({ ...prev, [name]: value }));
	}

	async function handleSubmit(event) {
		event.preventDefault();
		setFieldErrors({});
		setGeneralError("");
		try {
			await signup(formValues);
			navigate("/login");
		} catch (err) {
			// Checks to see if its a sign up error or something more general.
			if (err instanceof SignupValidationError) {
				setFieldErrors(err.errors);
			} else {
				setGeneralError("Something went wrong. Please try again.");
			}
			console.error(err);
		}
	}

	return (
		<>
			<h2>Signup</h2>
			{generalError && <p className="general-error">{generalError}</p>}

			<form onSubmit={handleSubmit}>
				<label htmlFor="email">Email:</label>
				<input
					id="email"
					name="email"
					type="email"
					value={formValues.email}
					onChange={handleChange}
				/>
				<FieldErrors errors={fieldErrors.email} />
				<label htmlFor="password">Password:</label>
				<input
					placeholder="Password"
					name="password"
					id="password"
					type="password"
					value={formValues.password}
					onChange={handleChange}
				/>
				<FieldErrors errors={fieldErrors.password} />
				<label htmlFor="postcode">Postcode:</label>
				<input
					placeholder="Postcode"
					name="postcode"
					id="postcode"
					type="text"
					autoComplete="postal-code"
					value={formValues.postcode}
					onChange={handleChange}
				/>
				<FieldErrors errors={fieldErrors.postcode} />
				<label htmlFor="firstName">First name:</label>
				<input
					placeholder="firstName"
					name="firstName"
					id="firstName"
					type="text"
					value={formValues.firstName}
					onChange={handleChange}
				/>
				<FieldErrors errors={fieldErrors.firstName} />
				<label htmlFor="lastName">Last name:</label>
				<input
					placeholder="lastName"
					name="lastName"
					id="lastName"
					type="text"
					value={formValues.lastName}
					onChange={handleChange}
				/>
				<FieldErrors errors={fieldErrors.lastName} />
				<input role="submit-button" id="submit" type="submit" value="Submit" />
			</form>
		</>
	);
}
