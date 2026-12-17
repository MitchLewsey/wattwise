// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function get_user_by_email(email) {

  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    }
  };

  const response = await fetch(`${BACKEND_URL}/users/email/${email}`, requestOptions);

  if (response.status === 200) {
    let data = await response.json();
    return data;
  } else {
    throw new Error(
      `Received status ${response.status} when logging in. Expected 200`
    );
  }
}

export async function signup(email, password) {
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

  let response = await fetch(`${BACKEND_URL}/users`, requestOptions);

  // docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/201
  if (response.status === 201) {
    return;
  } else {
    throw new Error(
      `Received status ${response.status} when signing up. Expected 201`
    );
  }
}
