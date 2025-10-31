import React from "react";
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";

export default function BookCard({ book, onSaveFavorite }) {
  const navigate = useNavigate();
  // Use cover_i for OpenLibrary cover
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : "https://via.placeholder.com/200x300?text=No+Cover";

  // work key looks like "/works/OLxxxxW"
  const workKey = book.key?.split("/").pop();

  return (
    <Card sx={{ maxWidth: 240, m: "auto", display: "flex", flexDirection: "column", height: "100%" }}>
      <CardMedia component="img" height="320" image={coverUrl} alt={book.title} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" gutterBottom noWrap>{book.title}</Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {book.author_name?.join(", ") || "Unknown Author"}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {book.first_publish_year ? `First: ${book.first_publish_year}` : ""}
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small" onClick={() => navigate(`/book/${workKey}`)}>Details</Button>

        <Button
          size="small"
          startIcon={<FavoriteIcon />}
          onClick={() => onSaveFavorite && onSaveFavorite(book)}
        >
          Save
        </Button>
      </CardActions>
    </Card>
  );
}
