import React, { useEffect, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import axios from "axios";
import { Typography, Button, Box, CircularProgress, Chip, Stack } from "@mui/material";

export default function BookDetail() {
  const { workId } = useParams();
  const [work, setWork] = useState(null);
  const [editions, setEditions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!workId) return;
    const load = async () => {
      setLoading(true);
      try {
        // Fetch work details
        const wRes = await axios.get(`https://openlibrary.org/works/${workId}.json`);
        setWork(wRes.data);

        // Fetch editions (to get edition keys and possible reading links)
        const eRes = await axios.get(`https://openlibrary.org/works/${workId}/editions.json?limit=20`);
        setEditions(eRes.data?.entries || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [workId]);

  const openReadPage = (edition) => {
    // Try to open the edition page on Open Library (user can read there if available)
    // edition.key is like "/books/OLxxxxM"
    if (!edition) return;
    const editionKey = edition.key?.split("/").pop();
    if (editionKey) {
      const url = `https://openlibrary.org/books/${editionKey}`;
      window.open(url, "_blank", "noopener");
    } else {
      // fallback: open the work page
      window.open(`https://openlibrary.org/works/${workId}`, "_blank", "noopener");
    }
  };

  const addToFavorites = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
      const item = { key: `/works/${workId}`, title: work?.title, author_name: work?.authors?.map(a => a.name) || [] };
      if (!saved.some(s => s.key === item.key)) {
        saved.unshift(item);
        localStorage.setItem("favorites", JSON.stringify(saved));
        alert("Added to favorites ❤️");
      } else {
        alert("Already in favorites");
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <CircularProgress />;

  if (!work) return <Typography>Book details not found.</Typography>;

  return (
    <Box sx={{ maxWidth: 900 }}>
      <Typography variant="h4" gutterBottom>{work.title}</Typography>

      {work.description && (
        <Typography variant="body1" sx={{ mb: 2 }}>
          {typeof work.description === "string" ? work.description : work.description.value}
        </Typography>
      )}

      <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap' }}>
        {work.subjects?.slice(0, 12).map((s) => <Chip key={s} label={s} sx={{ mb: 1 }} />)}
      </Stack>

      <Typography variant="body2" sx={{ mb: 2 }}>
        <strong>First published:</strong> {work.first_publish_date || "N/A"}
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <Button variant="contained" onClick={() => openReadPage(editions[0])}>📖 Read / Open</Button>
        <Button variant="outlined" onClick={addToFavorites}>❤️ Save to Favorites</Button>
        <Button component={RouterLink} to="/">⬅ Back to Search</Button>
      </Box>

      <Typography variant="h6" sx={{ mt: 3 }}>Available Editions (click to open)</Typography>

      <Stack spacing={1} sx={{ mt: 1 }}>
        {editions.length === 0 && <Typography>No editions found.</Typography>}
        {editions.map((ed) => {
          const editionKey = ed.key?.split("/").pop();
          const editionUrl = editionKey ? `https://openlibrary.org/books/${editionKey}` : null;
          return (
            <Box key={ed.key} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
              <Box>
                <Typography variant="subtitle2">{ed.title || "(untitled edition)"}</Typography>
                <Typography variant="caption">{ed.publish_date ? ed.publish_date : ""} {ed.publishers ? `· ${ed.publishers?.[0]}` : ""}</Typography>
              </Box>

              <Box>
                <Button size="small" onClick={() => openReadPage(ed)}>Open</Button>
                {editionUrl && <Button size="small" href={editionUrl} target="_blank" rel="noopener">Open Page</Button>}
              </Box>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
