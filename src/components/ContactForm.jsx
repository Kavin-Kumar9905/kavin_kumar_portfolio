import { useState } from "react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSuccess, setIsSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false); 

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData, 
            [name]: value 
        });

        if (errors[name]) {
            setErrors({...errors, [name]: ''});
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
        if (!formData.email.trim()) {
            newErrors.email = ' Please enter your email address.';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.';
        }
        if (!formData.message.trim()) newErrors.message = 'Please enter a message.';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:8080/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsSuccess(true);
                setFormData({ name: '', email: '', message: '' });
                setErrors({});
                setTimeout(() => setIsSuccess(false), 5000);
            } else {
                console.error("Failed to send message");
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return(
        <div>
            {isSuccess && (
                <div className="alert alert-success" role="alert">
                    Thanks! Your message has been sent. We'll get back to you soon.
                </div>
            )}

            <form id="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                    <label htmlFor="contact-name" className="form-label">Name</label>
                    <input 
                        type="text"
                        id="contact-name"
                        name="name"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <div className="form-error is-visible">{errors.name}</div>}
                </div>

                <div className="mb-3">
                    <label htmlFor="contact-email" className="form-label">Email</label>
                    <input 
                        type="email"
                        id="contact-email"
                        name="email"
                        className={`form-control ${errors.email ? 'is-invalid' :  ''}`}
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <div className="form-error is-visible">{errors.email}</div>}
                </div>

                <div className="mb-3">
                    <label htmlFor="contact-message" className="form-label">Message</label>
                    <textarea 
                        name="message" 
                        id="contact-message" 
                        rows={5} 
                        className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                        value={formData.message} 
                        onChange={handleChange}
                    ></textarea>
                    {errors.message && <div className="form-error is-visible">{errors.message}</div>}
                </div>

                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Send Message'}
                </button>
            </form>
        </div>
    );
}