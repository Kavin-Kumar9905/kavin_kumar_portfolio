import { useParams, Link } from 'react-router-dom';
import { menuItems } from '../data/menuItems';

export default function ProductDetail({ onAddToCart }) {
  const { id } = useParams(); 
  const item = menuItems.find(i => i.id === id); 

  if (!item) return <div className="container py-5"><h2>Product not found</h2></div>;

  return (
    <div className="container py-5">
      <Link to="/" className="btn btn-outline-secondary mb-4">&larr; Back to Menu</Link>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <img src={`/images/${item.image}`} alt={item.alt} className="img-fluid rounded" />
        </div>
        <div className="col-md-6">
          <h1>{item.name}</h1>
          <h3 className="text-muted">${item.price.toFixed(2)}</h3>
          <p className="lead">{item.description}</p>
          
          <h5 className="mt-4">Details</h5>
          <ul className="list-unstyled">
            <li><strong>Calories:</strong> {item.calories}</li>
            {item.ingredients && <li><strong>Ingredients:</strong> {item.ingredients.join(', ')}</li>}
          </ul>

          <button 
            className="btn btn-primary btn-lg mt-4" 
            onClick={() => onAddToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}