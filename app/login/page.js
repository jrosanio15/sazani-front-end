'use client'
import { useEffect, useState } from 'react';

export default function LoginPage() {

    // Setting the constants for email, password, and errors to be thrown for the form
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // frontend validation for email format
    const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

    // Handle form submission
    const handleSubmit = async (e) => {
        console.log(e);
        e.preventDefault(); // Prevents page refresh

        try {
            console.log("Here");
            // 🚨 Frontend validation
            if (!email || !password) {
                throw new Error("Email and password are required");
            }
            if (!isValidEmail(email)) {
                throw new Error("Please enter a valid email address");
            }
            if (password.length < 6) {
                throw new Error("Password must be at least 6 characters long");
            }

            // 🚨 Send request to Spring Boot
            const response = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                localStorage.setItem("userEmail", email);
                window.location.href = "/clothing";
                const backendError = await response.text(); // get backend message
                throw new Error(backendError);
            }

            alert("✅ Login successful!");
            setError("");
            window.location.href = "/clothing";
        } catch (err) {
            setError(err.message);
        }

    };

    return ( 
    <div>
        <h1 style={{ display: "flex", justifyContent: "center" }}>Welcome to SAZANI</h1>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <form onSubmit={(e) => handleSubmit(e)}>
                    <h3>User Login</h3>
                    <div>
                        <label style ={{ padding: 15 }}>Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                        />
                    </div>
                    <div>
                        <label style ={{ padding: 15 }}>Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                        />
                    </div>

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "blue", color: "white", border: "none", borderRadius: "5px" }}>
                    Login
                    </button>

                </form>
        </div>
    </div>
    )
}