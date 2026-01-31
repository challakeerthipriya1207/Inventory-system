async function testLogin() {
    const url = 'http://localhost:3000/api/auth/login';
    const credentials = {
        email: 'john@example.com',
        password: 'password123' // The password we created in Step 2
    };

    try {
        console.log("🔐 Attempting Login...");
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });

        const result = await response.json();
        console.log("Response:", result);
    } catch (error) {
        console.error("Error:", error);
    }
}

testLogin();