import api from './axiosConfig';

// GET all books
export const getBooks = async () => {
  const response = await api.get('/books');
  return response.data;
};

// POST a new book
export const addBook = async (bookData) => {
  const response = await api.post('/books', bookData);
  return response.data;
};

// PUT update a book
export const updateBook = async (id, updatedData) => {
  const response = await api.put(`/books/${id}`, updatedData);
  return response.data;
};

// DELETE a book
export const deleteBook = async (id) => {
  const response = await api.delete(`/books/${id}`);
  return response.data;
};
