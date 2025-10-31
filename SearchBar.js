import React, { useState, useEffect } from "react";
import { Box, TextField, Button, Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

/**
 * Props:
 *  - onSearch(query, filterType)
 * This SearchBar includes a small debounce to reduce API calls during typing.
 */

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [filterType, setFilterType] = useState("title");
  const [typingTimeout, setTypingTimeout] = useState(null);

  useEffect(() => {
    // live search with debounce
    if (!query) return;
    if (typingTimeout) clearTimeout(typingTimeout);
    const t = setTimeout(() => {
      onSearch(query, filterType);
    }, 650); // 650ms debounce
    setTypingTimeout(t);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, filterType]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query, filterType);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 2, alignItems: "center", mb: 3, flexWrap: "wrap" }}>
      <TextField
        sx={{ flex: 1, minWidth: 220 }}
        label={`Search by ${filterType}`}
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <FormControl sx={{ minWidth: 140 }}>
        <InputLabel id="filter-label">Filter</InputLabel>
        <Select
          labelId="filter-label"
          value={filterType}
          label="Filter"
          onChange={(e) => setFilterType(e.target.value)}
        >
          <MenuItem value="title">Title</MenuItem>
          <MenuItem value="author">Author</MenuItem>
          <MenuItem value="subject">Subject</MenuItem>
        </Select>
      </FormControl>

      <Button variant="contained" startIcon={<SearchIcon />} type="submit">
        Search
      </Button>
    </Box>
  );
}
