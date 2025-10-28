import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';

const EditBookModal = ({ book, onClose, onSave }) => {
  const [formData, setFormData] = useState(book);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(formData);
  };

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>Edit Book</DialogTitle>
      <DialogContent>
        {['title', 'author', 'genre', 'price', 'stock', 'publishedYear'].map((field) => (
          <TextField
            key={field}
            name={field}
            label={field}
            fullWidth
            margin="dense"
            value={formData[field]}
            onChange={handleChange}
          />
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditBookModal;
