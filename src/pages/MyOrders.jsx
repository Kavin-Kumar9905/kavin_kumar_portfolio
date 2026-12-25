import { useEffect, useState } from 'react';
import { getMyOrders, getOrderHistory } from '../api/api';

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const email = localStorage.getItem('email');
        console.log("EMAIL FROM STORAGE: ", email);

        getMyOrders(email)
            .then(res => {
                setOrders(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load orders:", err);
                setError('Failed to load orders.');
                setLoading(false);
            });
    }, []);

    const viewHistory = (orderId) => {
        getOrderHistory(orderId)
            .then(res => {
                setHistory(res.data);
                setSelectedOrder(orderId);
            })
            .catch(() => setError('Failed to load order history.'));
    };

    if (loading) return <div className="container py-5"><p>Loading orders...</p></div>;
    if (error) return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>;

    return (
        <div className="container py-5">
            <h2 className="mb-4">My Orders</h2>
            {orders.length === 0 ? (
                <p>You have no orders yet.</p>
            ) : (
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Status</th>
                            <th>Total</th>
                            <th>Address</th>
                            <th>Created</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td><span className="badge bg-info">{order.status}</span></td>
                                <td>${order.totalAmount.toFixed(2)}</td>
                                <td>{order.deliveryAddress}</td>
                                <td>{new Date(order.createdAt).toLocaleString()}</td>
                                <td>
                                    <button className="btn btn-sm btn-outline-primary" onClick={() => viewHistory(order.id)}>
                                        History
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {selectedOrder && (
                <div className="mt-4">
                    <h4>Status History for Order #{selectedOrder}</h4>
                    <ul className="list-group">
                        {history.map((h, idx) => (
                            <li key={idx} className="list-group-item d-flex justify-content-between">
                                <span>{h.status}</span>
                                <span className="text-muted">{new Date(h.changedAt).toLocaleString()}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}