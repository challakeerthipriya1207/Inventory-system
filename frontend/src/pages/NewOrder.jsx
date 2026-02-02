import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const NewOrder = () => {
    const navigate = useNavigate();
    // Hardcoded User ID 1 for now (Simulating a logged-in user)
    const [userId] = useState(1); 
    const [cart, setCart] = useState([
        { productId: 1, quantity: 1 } // Default item
    ]);
    const [message, setMessage] = useState("");

    const handleOrder = async () => {
        try {
            setMessage("Processing Order...");
             const response = await axios.post('https://inventory-backend-cdaz.onrender.com/api/orders', {
                userId: userId,
                items: cart
            });
            alert(`✅ Order Placed! ID: ${response.data.orderId}`);
            navigate('/'); // Go back to Dashboard
        } catch (error) {
            setMessage("❌ Failed: " + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>🛒 New Purchase Order</h1>
            <p>User ID: {userId}</p>

            <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px', maxWidth: '400px' }}>
                <h3>Cart</h3>
                {cart.map((item, index) => (
                    <div key={index} style={{ marginBottom: '10px' }}>
                        <label>Product ID: </label>
                        <input 
                            type="number" 
                            value={item.productId} 
                            onChange={(e) => {
                                const newCart = [...cart];
                                newCart[index].productId = parseInt(e.target.value);
                                setCart(newCart);
                            }}
                            style={{ width: '60px', marginRight: '10px' }}
                        />
                        <label>Qty: </label>
                        <input 
                            type="number" 
                            value={item.quantity} 
                            onChange={(e) => {
                                const newCart = [...cart];
                                newCart[index].quantity = parseInt(e.target.value);
                                setCart(newCart);
                            }}
                            style={{ width: '50px' }}
                        />
                    </div>
                ))}
                
                <button onClick={handleOrder} style={{
                    marginTop: '20px',
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '16px'
                }}>
                    Confirm Order (ACID Transaction)
                </button>

                {message && <p style={{ marginTop: '10px', fontWeight: 'bold' }}>{message}</p>}
            </div>
            
            <br />
            <button onClick={() => navigate('/')}>← Back to Dashboard</button>
        </div>
    );
};

export default NewOrder;