import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import BookList from "../components/BookList";
import axios from "axios";
import { CircularProgress, Typography, Stack } from "@mui/material";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const saveFavorite = (book) => {
    try {
      const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
      // avoid duplicates by using key
      if (!saved.some((b) => b.key === book.key)) {
        saved.unshift(book);
        localStorage.setItem("favorites", JSON.stringify(saved));
        alert("Saved to Favorites ❤️");
      } else {
        alert("Already in favorites");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchBooks = async (query, filterType = "title") => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      // encode query for safety
      const q = encodeURIComponent(query);
      const url = `https://openlibrary.org/search.json?${filterType}=${q}&limit=40`;
      const res = await axios.get(url);
      const docs = res.data?.docs || [];
      setBooks(docs);
      if (docs.length === 0) setError("No results found.");
    } catch (err) {
      console.error(err);
      setError("Failed to fetch results. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <SearchBar onSearch={fetchBooks} />

      {loading && (
        <Stack alignItems="center" sx={{ mt: 2 }}>
          <CircularProgress />
        </Stack>
      )}

      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}

      <BookList books={books} onSaveFavorite={saveFavorite} />
    </div>
  );
}
