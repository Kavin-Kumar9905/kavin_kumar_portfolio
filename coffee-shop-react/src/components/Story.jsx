export default function Story() {
    return (
        <section id="story">
            <div className="container">
                <div className="row g-4 align-items-center">
                    <div className="col-12 col-md-6">
                        <img 
                            src="/images/roastery.jpg" 
                            className="img-fluid rounded"
                            alt="Warm sunlit interior of the Hearth & Brew roastery" 
                        />
                    </div>
                    <div className="col-12 col-md-6">
                        <article>
                            <h2 className="mb-3">Our Story</h2>
                            <p>
                                Founded in 2019 in a converted neighborhood brick bakery, Hearth &amp; Brew began with a single cast-iron drum roaster and a simple conviction: great coffee should feel as welcoming as a warm kitchen table. We partner directly with smallholder farms across Ethiopia, Colombia, and Guatemala, roasting in small, closely monitored batches every Tuesday and Friday to highlight each harvest's natural sweetness.
                            </p>
                            <p className="mb-0">
                                Whether you are stopping by for a quiet morning pour-over before work or lingering over warm pastries with friends on a Sunday afternoon, our baristas dial in every shot with care. Every cup we serve is an invitation to slow down, savor the craft behind the bean, and connect with the community right outside our door.
                            </p>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
}