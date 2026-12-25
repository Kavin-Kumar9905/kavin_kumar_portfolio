import { Link } from 'react-router-dom';

export default function MenuCard({ item, onAddToCart }) {
    return (
        <div className="col-12 col-md-6 col-lg-4">
            <article className="card menu-card h-100">
                
                <Link to={`/product/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <img 
                        src={`/images/${item.image}`} 
                        alt={item.alt}
                        className="card-img-top" 
                    />
                    <div className="card-body pb-0">
                        <div>
                            <h3 className="card-title h5">{item.name}</h3>
                            <p className="card-text">{item.description}</p>
                        </div>
                    </div>
                </Link>

                <div className="card-body pt-0">
                    <div>
                        <span className="badge bg-secondary mb-2">${item.price.toFixed(2)}</span>
                        <div>
                            <button 
                                type="button" 
                                className="btn btn-primary add-to-cart"
                                onClick={() => onAddToCart(item)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
                
            </article>
        </div>
    );
}