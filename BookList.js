import React from "react";
import { Grid, Typography } from "@mui/material";
import BookCard from "./BookCard";

export default function BookList({ books = [], onSaveFavorite }) {
  if (!books || books.length === 0) {
    return <Typography variant="body1" sx={{ mt: 2 }}>No results yet — try searching for a book.</Typography>;
  }

  return (
    <Grid container spacing={3}>
      {books.map((b) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={b.key || b.cover_edition_key || Math.random()}>
          <BookCard book={b} onSaveFavorite={onSaveFavorite} />
        </Grid>
      ))}
    </Grid>
  );
}
