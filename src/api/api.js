import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

//Add token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- Auth ---
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);

// --- Menu ---
export const fetchMenu = () => api.get('/menu');

// --- Orders ---
export const placeOrder = (data) => api.post('/orders', data);
export const getMyOrders = (email) => api.get(`/orders/my-orders?email=${email}`);
export const getOrderHistory = (orderId) => api.get(`/orders/${orderId}/status-history`);

// --- Admin ---
export const getAllOrders = () => api.get('/admin/orders');
export const assignDelivery = (orderId, deliveryPersonId) => 
    api.patch(`/admin/orders/${orderId}/assign?deliveryPersonId=${deliveryPersonId}`);
export const updateOrderStatus = (orderId, status) => 
    api.patch(`/admin/orders/${orderId}/status?status=${status}`);

// --- Delivery ---
export const getDeliveryOrders = (email) => api.get(`/delivery/orders?email=${email}`);
export const updateDeliveryStatus = (orderId, status) =>
    api.patch(`/delivery/orders/${orderId}/status?status=${status}`);

export default api;