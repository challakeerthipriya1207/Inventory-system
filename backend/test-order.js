async function testOrder() {
    // 1. The URL must match your server's port (3000)
    const url = 'http://localhost:3000/api/orders';
    
    // 2. Data to send (Simulating a user buying products)
    const orderData = {
        userId: 1, // Make sure this User ID exists in your DB (from the seed data)
        items: [
            { productId: 3, quantity: 1 }, // Buying 1 Laptop
            { productId: 4, quantity: 1}  // Buying 2 Mice
        ]
    };

    try {
        console.log("🛒 Sending Order...");
        
        // 3. Send the POST request
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        // 4. Print the result
        const result = await response.json();
        console.log("Response:", result);
        
    } catch (error) {
        console.error("❌ Error: Could not connect to server.", error.cause);
    }
}

testOrder();