import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ cartCount, onOpenCart }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header>
            <nav className="navbar navbar-expand-md navbar-light sticky-top">
                <div className="container">
                    <Link className="navbar-brand" to="/">Hearth &amp; Brew</Link>

                    <div className="ms-auto d-flex align-items-center gap-2">
                        {/* Auth links based on role */}
                        {!user && (
                            <>
                                <Link to="/login" className="btn btn-outline-dark">Login</Link>
                                <Link to="/register" className="btn btn-outline-dark">Register</Link>
                            </>
                        )}

                        {user && user.role === 'CUSTOMER' && (
                            <>
                                <Link to="/my-orders" className="btn btn-outline-dark">My Orders</Link>
                                <button onClick={handleLogout} className="btn btn-outline-danger">Logout</button>
                            </>
                        )}

                        {user && user.role === 'ADMIN' && (
                            <>
                                <Link to="/admin" className="btn btn-outline-dark">Admin Dashboard</Link>
                                <button onClick={handleLogout} className="btn btn-outline-danger">Logout</button>
                            </>
                        )}

                        {user && user.role === 'DELIVERY' && (
                            <>
                                <Link to="/delivery" className="btn btn-outline-dark">Delivery Dashboard</Link>
                                <button onClick={handleLogout} className="btn btn-outline-danger">Logout</button>
                            </>
                        )}

                        {/* Cart icon (only for customers or guests) */}
                        {(!user || user.role === 'CUSTOMER') && (
                            <button
                                type="button"
                                className="btn btn-outline-dark position-relative"
                                onClick={onOpenCart}
                            >
                                <i className="bi bi-cart3"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    {cartCount}
                                </span>
                            </button>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}