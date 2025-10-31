import React, { useEffect, useState } from "react";
import { Typography, Grid, Card, CardContent, Button, CardActions } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(saved);
  }, []);

  const removeFavorite = (key) => {
    const updated = favorites.filter((f) => f.key !== key);
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>❤️ Favorites</Typography>
      {favorites.length === 0 && <Typography>No favorites yet — save some books!</Typography>}

      <Grid container spacing={2}>
        {favorites.map((b, idx) => (
          <Grid item xs={12} sm={6} md={4} key={b.key || idx}>
            <Card>
              <CardContent>
                <Typography variant="h6">{b.title || "(Untitled)"}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {b.author_name?.join?.(", ") || b.author_name || "Unknown"}
                </Typography>
              </CardContent>
              <CardActions>
                {b.key && b.key.startsWith("/works/") && (
                  <Button size="small" component={RouterLink} to={`/book/${b.key.split("/").pop()}`}>View</Button>
                )}
                <Button size="small" color="error" onClick={() => removeFavorite(b.key)}>Remove</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
