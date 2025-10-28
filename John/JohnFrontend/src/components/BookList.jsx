import React, { useState, useEffect } from 'react';
import {
  Table, TableHead, TableBody, TableRow, TableCell, Button, Paper, TableContainer,
} from '@mui/material';
import api from '../api/axios.js';
import EditBookModal from './EditBookModal.jsx';
import DeleteConfirmation from './DeleteConfirmation.jsx';

const BookList = ({ refresh }) => {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [deleteBookId, setDeleteBookId] = useState(null);

  const fetchBooks = async () => {
    const res = await api.get('/books');
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, [refresh]);

  const handleUpdate = async (updatedBook) => {
    await api.put(`/books/${updatedBook._id}`, updatedBook);
    fetchBooks();
    setEditBook(null);
  };

  const handleDelete = async () => {
    await api.delete(`/books/${deleteBookId}`);
    fetchBooks();
    setDeleteBookId(null);
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Author</TableCell>
              <TableCell>Genre</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Year</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {books.map((b) => (
              <TableRow key={b._id}>
                <TableCell>{b.title}</TableCell>
                <TableCell>{b.author}</TableCell>
                <TableCell>{b.genre}</TableCell>
                <TableCell>${b.price}</TableCell>
                <TableCell>{b.stock}</TableCell>
                <TableCell>{b.publishedYear}</TableCell>
                <TableCell>
                  <Button size="small" onClick={() => setEditBook(b)}>Edit</Button>
                  <Button size="small" color="error" onClick={() => setDeleteBookId(b._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {editBook && (
        <EditBookModal
          book={editBook}
          onClose={() => setEditBook(null)}
          onSave={handleUpdate}
        />
      )}

      {deleteBookId && (
        <DeleteConfirmation
          onConfirm={handleDelete}
          onCancel={() => setDeleteBookId(null)}
        />
      )}
    </>
  );
};

export default BookList;
