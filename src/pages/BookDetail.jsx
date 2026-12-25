import { useParams, useNavigate, Link } from 'react-router-dom';

const statusLabels = {
  want: "Want to Read",
  reading: "Reading",
  finished: "Finished"
};

export default function BookDetail({ books, onStatusChange, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const book = books.find(b => b.id === id);

  // If the id doesn't match any book
  if (!book) {
    return (
      <div className="container py-5 text-center">
        <h2>Book not found</h2>
        <p className="text-muted">No book with id "{id}".</p>
        <Link to="/" className="btn btn-primary">Back to Bookshelf</Link>
      </div>
    );
  }

  const handleStatusChange = (e) => {
    onStatusChange(book.id, e.target.value);
  };

  const handleDelete = () => {
    onDelete(book.id);
    navigate('/');
  };

  return (
    <div className="container py-5">
      <Link to="/" className="btn btn-sm btn-outline-secondary mb-4">
        <i className="bi bi-arrow-left me-1"></i>Back to Bookshelf
      </Link>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <h1 className="mb-1">{book.title}</h1>
          <p className="text-muted mb-4">{book.author}</p>

          <div className="mb-3">
            <label htmlFor="status-select" className="form-label fw-bold">Status</label>
            <select
              id="status-select"
              className="form-select"
              value={book.status}
              onChange={handleStatusChange}
            >
              <option value="want">Want to Read</option>
              <option value="reading">Reading</option>
              <option value="finished">Finished</option>
            </select>
          </div>

          <p className="text-muted small mb-4">
            Added on {book.dateAdded}
          </p>

          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={handleDelete}
          >
            <i className="bi bi-trash me-1"></i>Delete Book
          </button>
        </div>
      </div>
    </div>
  );
}