import React, { useState } from 'react';
import { Box, TextField, Button } from '@mui/material';
import api from '../api/axios.js';

const AddBookForm = ({ onBookAdded }) => {
  const [book, setBook] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    publishedYear: '',
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/books', book);
    setBook({ title: '', author: '', genre: '', price: '', stock: '', publishedYear: '' });
    onBookAdded();
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      {['title', 'author', 'genre', 'price', 'stock', 'publishedYear'].map((field) => (
        <TextField
          key={field}
          name={field}
          label={field}
          variant="outlined"
          value={book[field]}
          onChange={handleChange}
          sx={{ mr: 2, mb: 2 }}
          required={['title', 'author', 'genre', 'price'].includes(field)}
        />
      ))}
      <Button variant="contained" type="submit">
        Add Book
      </Button>
    </Box>
  );
};

export default AddBookForm;
