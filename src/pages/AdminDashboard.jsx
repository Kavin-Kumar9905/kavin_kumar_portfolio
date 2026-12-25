import { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus, assignDelivery } from '../api/api';

export default function AdminDashboard() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deliveryPersonIds, setDeliveryPersonIds] = useState({});

    const loadOrders = () => {
        getAllOrders()
            .then(res => {
                setOrders(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError('Failed to load orders.');
                setLoading(false);
            });
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const handleStatusUpdate = (orderId, status) => {
        setError('');
        updateOrderStatus(orderId, status)
            .then(() => loadOrders())
            .catch((err) => setError(err.response?.data?.message || 'Failed to update status.'));
    };

    const handleDeliveryIdChange = (orderId, value) => {
        setDeliveryPersonIds(prev => ({ ...prev, [orderId]: value }));
    };

    const handleAssign = (orderId) => {
        setError('');
        const deliveryId = deliveryPersonIds[orderId];
        if (!deliveryId) {
            setError('Please enter a delivery person ID.');
            return;
        }
        assignDelivery(orderId, deliveryId)
            .then(() => loadOrders())
            .catch((err) => setError(err.response?.data?.message || err.response?.data?.error || 'Failed to assign delivery person.'));
    };

    if (loading) return <div className="container py-5"><p>Loading orders...</p></div>;

    return (
        <div className="container py-5">
            <h2 className="mb-4">Admin Dashboard</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Status</th>
                        <th>Total</th>
                        <th>Delivery Person</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.customer?.email}</td>
                            <td><span className="badge bg-info">{order.status}</span></td>
                            <td>${order.totalAmount.toFixed(2)}</td>
                            <td>{order.deliveryPerson ? order.deliveryPerson.email : 'Unassigned'}</td>
                            <td>
                                <div className="d-flex gap-2">
                                    <button className="btn btn-sm btn-outline-primary" onClick={() => handleStatusUpdate(order.id, 'CONFIRMED')}>
                                        Confirm
                                    </button>
                                    <button className="btn btn-sm btn-outline-primary" onClick={() => handleStatusUpdate(order.id, 'PREPARING')}>
                                        Prepare
                                    </button>
                                    <input
                                        type="number"
                                        className="form-control form-control-sm"
                                        style={{ width: '80px' }}
                                        placeholder="Delivery ID"
                                        value={deliveryPersonIds[order.id] || ''}
                                        onChange={(e) => setDeliveryPersonIds(prev => ({ ...prev, [order.id]: e.target.value }))}
                                    />
                                    <button className="btn btn-sm btn-outline-success" onClick={() => handleAssign(order.id)}>
                                        Assign
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}