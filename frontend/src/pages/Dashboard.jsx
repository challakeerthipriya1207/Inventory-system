import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch both Orders and Products at the same time
        const fetchData = async () => {
            try {
              const ordersRes = await axios.get('https://inventory-backend-cdaz.onrender.com/api/orders');
              const productsRes = await axios.get('https://inventory-backend-cdaz.onrender.com/api/products');
                
                setOrders(ordersRes.data.orders);
                setProducts(productsRes.data.products);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching data:", err);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Prepare Data for the Chart
    const chartData = {
        labels: products.map(p => p.name), // Product Names on X-axis
        datasets: [
            {
                label: 'Stock Quantity',
                data: products.map(p => p.stock_quantity), // Stock numbers on Y-axis
                backgroundColor: 'rgba(54, 162, 235, 0.6)', // Blue bars
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
            },
        ],
    };

    if (loading) return <h2>Loading Dashboard...</h2>;

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{textAlign: 'center'}}>📊 Executive Dashboard</h1>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h3>Inventory Overview</h3>
                <Link to="/new-order">
                    <button style={{
                        padding: '10px 20px', 
                        backgroundColor: '#28a745', 
                        color: 'white', 
                        border: 'none', 
                        cursor: 'pointer',
                        borderRadius: '5px',
                        fontSize: '16px'
                    }}>
                        + Place New Order
                    </button>
                </Link>
            </div>

            {/* --- THE CHART --- */}
            <div style={{ height: '300px', marginBottom: '50px' }}>
                <Bar 
                    data={chartData} 
                    options={{ 
                        responsive: true, 
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: 'top' },
                            title: { display: true, text: 'Real-Time Stock Levels' }
                        }
                    }} 
                />
            </div>

            <h3>Recent Orders</h3>
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: '#f8f9fa' }}>
                    <tr>
                        <th>Order ID</th>
                        <th>User ID</th>
                        <th>Total</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td>#{order.id}</td>
                            <td>User {order.user_id}</td>
                            <td><strong>${order.total_amount}</strong></td>
                            <td>{new Date(order.created_at).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;