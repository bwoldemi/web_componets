const bcrypt = require("bcrypt");

// Simple in-memory user store. Replace with a real database later.
const users = [
    {
        id: 1,
        username: "admin",
        password: bcrypt.hashSync("admin123", 10)
    }
];

async function findByUsername(username) {
    return users.find((u) => u.username === username) || null;
}

async function findById(id) {
    return users.find((u) => u.id === id) || null;
}

module.exports = { findByUsername, findById };
