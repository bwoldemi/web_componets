
const API = "/api/auth";

export async function login(username, password) {

    const response = await fetch(`${API}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data.user;
}

export async function getCurrentUser() {

    const response = await fetch(`${API}/me`, {
        credentials: "include"
    });

    if (!response.ok) {
        return null;
    }

    const data = await response.json();

    return data.user;
}

export async function logout() {

    const response = await fetch(`${API}/logout`, {
        method: "POST",
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Logout failed");
    }

    return true;
}
