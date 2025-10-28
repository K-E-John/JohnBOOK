import React, { useState } from 'react';
import { Container, Typography } from '@mui/material';
import AddBookForm from './components/AddBookForm.jsx';
import BookList from './components/BookList.jsx';

const App = () => {
  const [refresh, setRefresh] = useState(false);

  const handleRefresh = () => setRefresh((prev) => !prev);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        📚 Book Inventory
      </Typography>
      <AddBookForm onBookAdded={handleRefresh} />
      <BookList refresh={refresh} />
    </Container>
  );
};

export default App;
