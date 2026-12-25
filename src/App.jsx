import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { fetchMenu } from './api/api';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import MenuCard from './components/MenuCard';
import Story from './components/Story';
import Visit from './components/Visit';
import Footer from './components/Footer';
import CartModal from './components/CartModal';

import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import MyOrders from './pages/MyOrders';
import AdminDashboard from './pages/AdminDashboard';
import DeliveryDashboard from './pages/DeliveryDashboard';

function App() {
    const [category, setCategory] = useState("all");
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMenu()
            .then(res => {
                setMenuItems(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch menu:", err);
                setLoading(false);
            });
    }, []);

    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const filteredItems = category === "all"
        ? menuItems
        : menuItems.filter(item => item.category === category);

    const handleAddToCart = (itemToAdd) => {
        setCart([...cart, itemToAdd]);
    };

    const handleRemove = (indexToRemove) => {
        setCart(cart.filter((_, index) => index !== indexToRemove));
    };

    return (
        <AuthProvider>
            <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />

            <Routes>
                <Route path="/" element={
                    <main>
                        <Hero />

                        <section id="menu" className="py-5">
                            <div className="container">
                                <h2 className="text-center mb-5">Featured Menu</h2>
                                <FilterBar activeCategory={category} onFilterChange={setCategory} />
                                <div className="row g-4">
                                    {loading ? (
                                        <p className="text-center">Loading menu...</p>
                                    ) : (
                                        filteredItems.map((item) => (
                                            <MenuCard
                                                key={item.id}
                                                item={item}
                                                onAddToCart={handleAddToCart}
                                            />
                                        ))
                                    )}
                                </div>
                            </div>
                        </section>

                        <Story />
                        <Visit />
                    </main>
                } />

                <Route path="/product/:id" element={
                    <ProductDetail onAddToCart={handleAddToCart} />
                } />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/delivery" element={<DeliveryDashboard />} />
            </Routes>

            <Footer />

            <CartModal
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cart={cart}
                onRemove={handleRemove}
                onOrderSuccess={() => setCart([])}
            />
        </AuthProvider>
    );
}

export default App;