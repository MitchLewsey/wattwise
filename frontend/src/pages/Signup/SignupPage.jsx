import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup, SignupValidationError } from "../../services/authentication";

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
			{generalError && (
				<p className="general-error">Something went wrong. Please try again.</p>
			)}

			<form onSubmit={handleSubmit}>
				<label htmlFor="email">Email:</label>
				<input
					id="email"
					name="email"
					type="text"
					value={formValues.email}
					onChange={handleChange}
				/>
				{fieldErrors.email && (
					<ul>
						{fieldErrors.email?.map((error, index) => (
							<li key={index}>{error}</li>
						))}
					</ul>
				)}
				<label htmlFor="password">Password:</label>
				<input
					placeholder="Password"
					name="password"
					id="password"
					type="password"
					value={formValues.password}
					onChange={handleChange}
				/>
				{fieldErrors.password && (
					<ul>
						{fieldErrors.password?.map((error, index) => (
							<li key={index}>{error}</li>
						))}
					</ul>
				)}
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
				{fieldErrors.postcode && (
					<ul>
						{fieldErrors.postcode?.map((error, index) => (
							<li key={index}>{error}</li>
						))}
					</ul>
				)}
				<label htmlFor="firstName">First name:</label>
				<input
					placeholder="firstName"
					name="firstName"
					id="firstName"
					type="text"
					value={formValues.firstName}
					onChange={handleChange}
				/>
				{fieldErrors.firstName && (
					<ul>
						{fieldErrors.firstName?.map((error, index) => (
							<li key={index}>{error}</li>
						))}
					</ul>
				)}
				<label htmlFor="lastName">Last name:</label>
				<input
					placeholder="lastName"
					name="lastName"
					id="lastName"
					type="text"
					value={formValues.lastName}
					onChange={handleChange}
				/>
				{fieldErrors.lastName && (
					<ul>
						{fieldErrors.lastName?.map((error, index) => (
							<li key={index}>{error}</li>
						))}
					</ul>
				)}
				<input role="submit-button" id="submit" type="submit" value="Submit" />
			</form>
		</>
	);
}
