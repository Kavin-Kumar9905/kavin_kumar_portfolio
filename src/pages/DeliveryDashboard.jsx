import { useEffect, useState } from 'react';
import { getDeliveryOrders, updateDeliveryStatus } from '../api/api';

export default function DeliveryDashboard() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadOrders = () => {
        const email = localStorage.getItem('email');
        getDeliveryOrders(email)
            .then(res => {
                setOrders(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError('Failed to load assigned orders.');
                setLoading(false);
            });
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const handleStatusUpdate = (orderId, status) => {
        setError('');
        updateDeliveryStatus(orderId, status)
            .then(() => loadOrders())
            .catch((err) => setError(err.response?.data?.message || 'Failed to update status.'));
    };

    if (loading) return <div className="container py-5"><p>Loading assigned orders...</p></div>;

    return (
        <div className="container py-5">
            <h2 className="mb-4">Delivery Dashboard</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {orders.length === 0 ? (
                <p>No orders assigned to you.</p>
            ) : (
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Address</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.customer?.email}</td>
                                <td>{order.deliveryAddress}</td>
                                <td><span className="badge bg-info">{order.status}</span></td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleStatusUpdate(order.id, 'OUT_FOR_DELIVERY')}>
                                            Out for Delivery
                                        </button>
                                        <button className="btn btn-sm btn-outline-success" onClick={() => handleStatusUpdate(order.id, 'DELIVERED')}>
                                            Delivered
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}