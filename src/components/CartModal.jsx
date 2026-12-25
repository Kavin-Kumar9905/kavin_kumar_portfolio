import { useState } from 'react';
import { placeOrder } from '../api/api';

export default function CartModal({ isOpen, onClose, cart, onRemove, onOrderSuccess }) {
    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    if (!isOpen) return null;

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const handlePlaceOrder = async () => {
        if (!deliveryAddress.trim()) {
            setError('Please enter a delivery address.');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const email = localStorage.getItem('email');
            const orderRequest = {
                items: cart.map(item => ({
                    menuItemId: item.id,
                    quantity: 1
                })),
                deliveryAddress: deliveryAddress,
                customerEmail: email
            };

            await placeOrder(orderRequest);
            setSuccess(true);

            setTimeout(() => {
                if (onOrderSuccess) onOrderSuccess();
                setSuccess(false);
                setDeliveryAddress('');
                onClose();
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.error || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="modal-backdrop fade show"></div>
            <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'transparent' }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2 className="modal-title h5">Your Cart</h2>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>

                        <div className="modal-body">
                            {success ? (
                                <div className="alert alert-success">
                                    Order placed successfully!
                                </div>
                            ) : cart.length === 0 ? (
                                <p className="cart-empty text-center py-4">Your cart is empty.</p>
                            ) : (
                                <>
                                    {cart.map((item, index) => (
                                        <div key={index} className="cart-item d-flex justify-content-between align-items-center py-2 border-bottom">
                                            <div>
                                                <div className="fw-bold">{item.name}</div>
                                                <div className="text-muted small">${item.price.toFixed(2)}</div>
                                            </div>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => onRemove(index)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ))}

                                    <div className="d-flex justify-content-between mt-3 pt-3 border-top">
                                        <strong>Total:</strong>
                                        <strong>${total.toFixed(2)}</strong>
                                    </div>

                                    <div className="mt-3">
                                        <label className="form-label">Delivery Address</label>
                                        <textarea
                                            className="form-control"
                                            rows="2"
                                            placeholder="Enter your delivery address"
                                            value={deliveryAddress}
                                            onChange={(e) => setDeliveryAddress(e.target.value)}
                                        />
                                    </div>

                                    {error && <div className="alert alert-danger mt-3">{error}</div>}
                                </>
                            )}
                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
                                Close
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handlePlaceOrder}
                                disabled={loading || cart.length === 0 || success}
                            >
                                {loading ? 'Placing Order...' : 'Place Order'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}