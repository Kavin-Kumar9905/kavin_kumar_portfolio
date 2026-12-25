import ContactForm from "./ContactForm";

export default function Visit() {
    return (
        <section id="visit">
            <div className="container">
                <h2 className="text-center mb-5">Visit &amp; Contact</h2>
                <div className="row g-5">
                    <div className="col-12 col-md-6">
                        <h3 className="h4 mb-3">Hours &amp; Location</h3>
                        <ul className="list-group list-group-flush mb-4">
                            <li className="list-group-item d-flex justify-content-between"><span>Monday</span><span>7:00 AM - 5:00 PM</span></li>
                            <li className="list-group-item d-flex justify-content-between"><span>Tuesday</span><span>7:00 AM - 5:00 PM</span></li>
                            <li className="list-group-item d-flex justify-content-between"><span>Wednesday</span><span>7:00 AM - 5:00 PM</span></li>
                            <li className="list-group-item d-flex justify-content-between"><span>Thursday</span><span>7:00 AM - 6:00 PM</span></li>
                            <li className="list-group-item d-flex justify-content-between"><span>Friday</span><span>7:00 AM - 6:00 PM</span></li>
                            <li className="list-group-item d-flex justify-content-between"><span>Saturday</span><span>8:00 AM - 6:00 PM</span></li>
                            <li className="list-group-item d-flex justify-content-between"><span>Sunday</span><span>8:00 AM - 4:00 PM</span></li>
                        </ul>
                        <address className="mb-3">
                            <strong>Hearth &amp; Brew Roastery &amp; Caf&eacute;</strong><br />
                            418 Elmwood Avenue<br />
                            Portland, OR 97205<br />
                            <a href="tel:+15035550194">(503) 555-0194</a>
                        </address>
                        <img src="/images/map.png" className="img-fluid rounded" alt="Static street map showing Hearth & Brew" />
                    </div>
                    <div className="col-12 col-md-6">
                        <h3 className="h4 mb-3">Send Us a Note</h3>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}