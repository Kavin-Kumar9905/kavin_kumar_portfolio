export default function ProductDetailModal({ item, onClose, onAddToCart }) {
  return (
    <>
      <div className="modal-backdrop fade show"></div>
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'transparent' }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title h4">{item.name}</h2>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              <img src={`/images/${item.image}`} alt={item.alt} className="img-fluid rounded mb-3" />
              <p>{item.description}</p>
              <h5 className="mt-4">Details</h5>
              <p><strong>Calories:</strong> {item.calories}</p>
              
              {item.ingredients && item.ingredients.length > 0 && (
                <p><strong>Ingredients:</strong> {item.ingredients.join(', ')}</p>
              )}
              
              {item.sizes && item.sizes.length > 0 && (
                <p><strong>Sizes:</strong> {item.sizes.join(', ')}</p>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
              <button 
                type="button" 
                className="btn btn-primary" 
                onClick={() => {
                  onAddToCart(item);
                  onClose();
                }}
              >
                Add to Cart (${item.price.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}