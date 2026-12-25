import { useState } from 'react';
import { Link } from 'react-router-dom';

const statusLabels = {
  want: "Want to Read",
  reading: "Reading",
  finished: "Finished"
};

const statusBadges = {
  want: "bg-secondary",
  reading: "bg-primary",
  finished: "bg-success"
};

export default function Bookshelf({ books }) {
  const [filter, setFilter] = useState("all");

  const filteredBooks = filter === "all"
    ? books
    : books.filter(book => book.status === filter);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">My Bookshelf</h1>
        <Link to="/add" className="btn btn-primary">
          <i className="bi bi-plus-lg me-1"></i>Add Book
        </Link>
      </div>

      <div className="filter-bar mb-4">
        {["all", "want", "reading", "finished"].map(status => (
          <button
            key={status}
            type="button"
            className={`btn btn-sm btn-outline-secondary filter-btn ${filter === status ? "active" : ""}`}
            onClick={() => setFilter(status)}
          >
            {status === "all" ? "All" : statusLabels[status]}
          </button>
        ))}
      </div>

      {filteredBooks.length === 0 ? (
        <div className="empty-state text-center py-5">
          <i className="bi bi-book fs-1 d-block mb-2 text-muted"></i>
          <p className="text-muted">No books in this list yet.</p>
        </div>
      ) : (
        <div className="row g-3">
          {filteredBooks.map(book => (
            <div key={book.id} className="col-12 col-md-6 col-lg-4">
              <Link to={`/book/${book.id}`} className="text-decoration-none">
                <div className="card h-100 book-card">
                  <div className="card-body">
                    <h5 className="card-title">{book.title}</h5>
                    <p className="card-text text-muted mb-2">{book.author}</p>
                    <span className={`badge ${statusBadges[book.status]}`}>
                      {statusLabels[book.status]}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}