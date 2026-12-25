import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function AddBook({ onAddBook }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("want");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim()) {
      setError("Please enter both a title and an author.");
      return;
    }

    const newBook = {
      id: "book-" + Date.now(),
      title: title.trim(),
      author: author.trim(),
      status: status,
      dateAdded: new Date().toISOString().split("T")[0]  // YYYY-MM-DD
    };

    onAddBook(newBook);
    navigate("/");
  };

  return (
    <div className="container py-5" style={{ maxWidth: "600px" }}>
      <Link to="/" className="btn btn-sm btn-outline-secondary mb-4">
        <i className="bi bi-arrow-left me-1"></i>Back to Bookshelf
      </Link>

      <h1 className="mb-4">Add a Book</h1>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="book-title" className="form-label fw-bold">Title</label>
          <input
            type="text"
            id="book-title"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="book-author" className="form-label fw-bold">Author</label>
          <input
            type="text"
            id="book-author"
            className="form-control"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="book-status" className="form-label fw-bold">Status</label>
          <select
            id="book-status"
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="want">Want to Read</option>
            <option value="reading">Reading</option>
            <option value="finished">Finished</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Add Book
        </button>
      </form>
    </div>
  );
}