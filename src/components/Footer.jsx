export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="row align-items-center gy-3">
                    <div className="col-12 col-md-6 text-center text-md-start">
                        <p className="mb-0">&copy; 2026 Hearth &amp; Brew. All rights reserved.</p>
                    </div>
                    <div className="col-12 col-md-6 text-center text-md-end">
                        <div className="footer-links d-inline-flex align-items-center gap-3">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X">
                                <i className="bi bi-twitter-x"></i>
                            </a>
                            <a href="#hero" className="back-to-top ms-2">Back to top &uarr;</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}