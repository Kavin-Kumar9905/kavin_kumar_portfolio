import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Bookshelf from './pages/Bookshelf';
import BookDetail from './pages/BookDetail';
import AddBook from './pages/AddBook';
import { seedBooks } from './data/books';

function App() {
  // Lazy initializer: load from Local Storage, or fall back to seedBooks
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : seedBooks;
  });

  // Persist to Local Storage on every change
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const handleAddBook = (newBook) => {
    setBooks([...books, newBook]);
  };

  const handleStatusChange = (id, newStatus) => {
    setBooks(books.map(book =>
      book.id === id ? { ...book, status: newStatus } : book
    ));
  };

  const handleDelete = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  return (
    <div>
      <Routes>
        <Route path="/" element={<Bookshelf books={books} />} />
        <Route
          path="/book/:id"
          element={
            <BookDetail
              books={books}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          }
        />
        <Route path="/add" element={<AddBook onAddBook={handleAddBook} />} />
      </Routes>
    </div>
  );
}

export default App;